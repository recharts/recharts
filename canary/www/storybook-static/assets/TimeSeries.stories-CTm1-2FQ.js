import{R as e}from"./iframe-BBzanN8k.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BUQpBu7N.js";import{R as h}from"./zIndexSlice-cFjwfXIR.js";import{C as g}from"./ComposedChart-DzO5ujh0.js";import{L as x}from"./Line-C2Zs7pIx.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-B6T6vF5m.js";import{T as V}from"./Tooltip-Bf8ToQmF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjTO9z8x.js";import"./get-cmkoey9f.js";import"./CartesianAxis-B6BN_L1j.js";import"./Layer-B7gO5TWi.js";import"./Text-CbbPb3X-.js";import"./ZIndexLayer-BUkjx6-Q.js";import"./index-D3Y0r9RO.js";import"./index-DFtuFGXl.js";import"./Label-CH3_4WLq.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CX9QeYXV.js";import"./redux-toolkit.esm-32Oiji43.js";import"./types-B0qAzGw7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-dGF6_ia-.js";import"./index-BUuYb-bH.js";import"./index-B2v3fAFL.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-B_MOE-tS.js";import"./RechartsWrapper-C_udMZoZ.js";import"./index-Dn-6NWpA.js";import"./fillDefinitions-ClhUyiku.js";import"./CartesianChart-nYlki0S5.js";import"./chartDataContext-DjwOGjcx.js";import"./CategoricalChart-D8OmtX5O.js";import"./getRadiusAndStrokeWidthFromDot-BIUdEzCg.js";import"./Curve-CI4ygxm8.js";import"./step-gjW95bTc.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-2xUBhTuH.js";import"./dataEntryStyles-BoFniryL.js";import"./ActivePoints-CrfARb0n.js";import"./Dot-CKxThBzh.js";import"./activeStyles-DaO2yu8P.js";import"./useAnimationId-6CLyznB1.js";import"./Symbols-tyS_Dk10.js";import"./symbol-Ht3c4w6y.js";import"./ErrorBarContext-CzPaz9KF.js";import"./SetGraphicalItem-DQ-mLK82.js";import"./ActiveShapeUtils-CHUY6bj3.js";import"./useEffectiveDataKey-CjT_xaN8.js";import"./getUniqPayload-XZ_SnrMA.js";import"./uniqBy-uLjImQA0.js";import"./iteratee-CFuCwZgc.js";import"./isArguments-D_mRQkS-.js";import"./Cross-FjDozTVY.js";import"./Rectangle-B-_PcjlQ.js";import"./util-Dxo8gN5i.js";import"./Sector-CnWAnUgb.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
