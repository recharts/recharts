import{R as e}from"./iframe-CQCHoacD.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-tZQbYXCz.js";import{R as h}from"./zIndexSlice-C-r1f8hb.js";import{C as g}from"./ComposedChart-OVQl0xRT.js";import{L as x}from"./Line-BOKw9_s-.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-D7Qfm4RK.js";import{T as V}from"./Tooltip-Bt1t8RzX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmoRpUpZ.js";import"./get-CjriyByo.js";import"./CartesianAxis-DnpZc3fA.js";import"./Layer-BcLgp8Sh.js";import"./Text-CdezWe5P.js";import"./ZIndexLayer-DVFmYNIi.js";import"./index-CW-gH5Wa.js";import"./index-DGDDvMP8.js";import"./Label-FdL-laeu.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B0AXIJ6u.js";import"./redux-toolkit.esm-S8AQYZmv.js";import"./types-D4215Agn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CXuMLIvN.js";import"./index-BUCsJgGW.js";import"./index-CdiV6UXg.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-D9k1x4sg.js";import"./RechartsWrapper-DElUt5IE.js";import"./index-BeE2t3Yk.js";import"./fillDefinitions-DGdw97In.js";import"./CartesianChart-ZchmToXp.js";import"./chartDataContext-OOpMCpAM.js";import"./CategoricalChart-CvMlSYiB.js";import"./getRadiusAndStrokeWidthFromDot-lWSY-45V.js";import"./Curve-1NQk-pox.js";import"./step-BRpXnKya.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-LUavkYXb.js";import"./dataEntryStyles-DSZ9Z7ue.js";import"./ActivePoints-CIyyD-dw.js";import"./Dot-Ce6W6_qU.js";import"./activeStyles-C_e0Gb3b.js";import"./useAnimationId-DWBksYm2.js";import"./Symbols-Bj1yyiju.js";import"./symbol-G5Jil8xH.js";import"./ErrorBarContext-BAjdtJ9R.js";import"./SetGraphicalItem-CIN6vzMJ.js";import"./ActiveShapeUtils-CQ-SPu-i.js";import"./useEffectiveDataKey-CUeWlh9m.js";import"./getUniqPayload-30e0f8E_.js";import"./uniqBy-BTfEjHQ1.js";import"./iteratee-BXC_CQWT.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CWXZvqmV.js";import"./Rectangle-nRE1gYNA.js";import"./util-Dxo8gN5i.js";import"./Sector-DB5PuI-N.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
