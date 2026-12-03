import{R as e}from"./iframe-D86DSFa0.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-9kwfybrU.js";import{R as h}from"./zIndexSlice-Bi_5Q9V4.js";import{C as g}from"./ComposedChart-Ut9SJpHj.js";import{L as x}from"./Line--dhfCJyy.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DqXZpYe_.js";import{T as V}from"./Tooltip-D-IDwz-B.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CeazGsh6.js";import"./get-cmkoey9f.js";import"./CartesianAxis-DQFRjeme.js";import"./Layer-1kaqjogI.js";import"./Text--hbsldAf.js";import"./ZIndexLayer-uV1gIwWi.js";import"./index-Cvkfmaj_.js";import"./index-DIWn_zOG.js";import"./Label-BSAxfA9Z.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B0TdnTKd.js";import"./redux-toolkit.esm-CSOC9e6R.js";import"./types-Cvqn9sqO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BMXnVD3x.js";import"./index-BU_JA29Z.js";import"./index-8xcJURoH.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-p2xcA1Ga.js";import"./RechartsWrapper-Cym01yBA.js";import"./index-DygdOtDc.js";import"./fillDefinitions-Cv9mLmmd.js";import"./CartesianChart-BONtJ_9u.js";import"./chartDataContext-McfY2F44.js";import"./CategoricalChart-CdRw7ryJ.js";import"./getRadiusAndStrokeWidthFromDot-ae-ryD4B.js";import"./Curve-CWm0ti_N.js";import"./step-DveGloxS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BJs0MSyl.js";import"./dataEntryStyles-5fsHpaam.js";import"./ActivePoints-JBp0raei.js";import"./Dot-CZLkqmxg.js";import"./activeStyles-DkktW1N4.js";import"./useAnimationId-D8bnUZjX.js";import"./Symbols-DhdlMx6q.js";import"./symbol-DdHtaZ-6.js";import"./ErrorBarContext-BhaxZaW1.js";import"./SetGraphicalItem-BV4-mU7R.js";import"./ActiveShapeUtils-CbGGPxJ2.js";import"./useEffectiveDataKey-B1NcpVMt.js";import"./getUniqPayload-D-PJHqYW.js";import"./uniqBy-iKdWClSP.js";import"./iteratee-DoeQcoGi.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DwA8Lo8v.js";import"./Rectangle-CTC8lpiw.js";import"./util-Dxo8gN5i.js";import"./Sector-CouNzWsH.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
