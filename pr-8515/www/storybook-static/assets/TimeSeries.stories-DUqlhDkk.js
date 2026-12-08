import{R as e}from"./iframe-BlHu0135.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CtgRa_N1.js";import{R as h}from"./zIndexSlice-Ba7c4Jns.js";import{C as g}from"./ComposedChart-CQwy0_uY.js";import{L as x}from"./Line-CwEmGhsH.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-BwuF3ZRU.js";import{T as V}from"./Tooltip-BWlFUVtp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BcSnRbuN.js";import"./get-cmkoey9f.js";import"./CartesianAxis-0lBN6yqE.js";import"./Layer-DWT2iXSu.js";import"./Text-Bn1JWf1L.js";import"./ZIndexLayer-BlmC74IV.js";import"./index-B_EQXDUV.js";import"./index-D2_ZpcBo.js";import"./Label-CsKC_4BR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DLbI0tRJ.js";import"./redux-toolkit.esm-Cd4WipSG.js";import"./types-CyQvDS7-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-3HoBmwSM.js";import"./index-xsBDTeCC.js";import"./index-CvqWRl12.js";import"./axisSelectors-BiwRCxwi.js";import"./RechartsWrapper-DGBuxDy9.js";import"./index-CpLZTgc0.js";import"./fillDefinitions-WuD73wxd.js";import"./CartesianChart-QrXcP8to.js";import"./chartDataContext-BYvMVvdd.js";import"./CategoricalChart-Cj92lbCL.js";import"./getRadiusAndStrokeWidthFromDot-uJ0dg6xN.js";import"./Curve-DVvh-IP3.js";import"./step-Bqp0A582.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bsw6Ylea.js";import"./useAnimationId-bf63GnmC.js";import"./dataEntryStyles-C6m59olP.js";import"./ActivePoints-ChaJYnJ0.js";import"./Dot-CmrpLDc5.js";import"./activeStyles-DItxUczd.js";import"./Symbols-DO0q3A5g.js";import"./symbol-BqQaDb1S.js";import"./ErrorBarContext-C9vIjqS1.js";import"./SetGraphicalItem-BSa8lGUR.js";import"./ActiveShapeUtils-CuinnI7K.js";import"./useEffectiveDataKey-CKHowKCW.js";import"./getUniqPayload-Bq2Ki5WG.js";import"./uniqBy-DkaiuRKj.js";import"./iteratee-HWEoBxDo.js";import"./isArguments-C5dUpGuG.js";import"./Cross-LRhlaPrg.js";import"./Rectangle-HlTnOcnS.js";import"./util-Dxo8gN5i.js";import"./Sector-cSZY4uRF.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
