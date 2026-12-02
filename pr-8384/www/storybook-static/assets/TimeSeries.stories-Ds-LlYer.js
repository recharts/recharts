import{R as e}from"./iframe-CaRL06_q.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BZYW8fNw.js";import{R as h}from"./zIndexSlice-B3-EXDSn.js";import{C as g}from"./ComposedChart-DxHjwnGk.js";import{L as x}from"./Line-CitrF506.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Bab0EpP9.js";import{T as V}from"./Tooltip-C-VI8kb8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUuP1dQg.js";import"./get-cmkoey9f.js";import"./CartesianAxis-XEI1dtIp.js";import"./Layer-Da0BtykQ.js";import"./Text-nLI6TPLL.js";import"./ZIndexLayer-Bytx5pPT.js";import"./index-CUFtJBvv.js";import"./index-Cc-J8AIn.js";import"./Label-Duy8SWvw.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dd4CfOxC.js";import"./redux-toolkit.esm-CZtCFflw.js";import"./types-Bla6_F2g.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-s_xYCdAI.js";import"./index-BKhD2lkw.js";import"./index-C1vFXapm.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-DupxNv6A.js";import"./RechartsWrapper-B5H8LQiG.js";import"./index-D7zmHCNL.js";import"./fillDefinitions-Dxrl2rgS.js";import"./CartesianChart-BikTPWpC.js";import"./chartDataContext-C4XNpRE_.js";import"./CategoricalChart-BimSVwvC.js";import"./getRadiusAndStrokeWidthFromDot-C9XRDHaU.js";import"./Curve-CWaMq-Km.js";import"./step-BmFHMx3z.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CzCBLYqu.js";import"./dataEntryStyles-BgKJkCCn.js";import"./ActivePoints-DyMAtBIb.js";import"./Dot-JRRSf6r7.js";import"./activeStyles-DPgNHHFj.js";import"./useAnimationId-vGkXRffO.js";import"./Symbols-6yz78P14.js";import"./symbol-D_xubDJC.js";import"./ErrorBarContext-DNh9P5yT.js";import"./SetGraphicalItem-C1Nsg2Ts.js";import"./ActiveShapeUtils-CComG5R9.js";import"./useEffectiveDataKey-Bzczi6sA.js";import"./getUniqPayload-DnkjHmrk.js";import"./uniqBy-Dg59ZrgO.js";import"./iteratee-Ddrxc8hJ.js";import"./isArguments-D_mRQkS-.js";import"./Cross-YOA0aTYZ.js";import"./Rectangle-CT1slM5q.js";import"./util-Dxo8gN5i.js";import"./Sector-BfA_-PEX.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
