import{R as e}from"./iframe-DW526MEP.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BHemFM5W.js";import{R as h}from"./zIndexSlice-BuXOsYUm.js";import{C as g}from"./ComposedChart-dtXiHfIP.js";import{L as x}from"./Line-CjXPZObC.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-CoGO5YnL.js";import{T as V}from"./Tooltip-AGulRQ4h.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPQx-TT-.js";import"./get-cmkoey9f.js";import"./CartesianAxis-G5TACg_m.js";import"./Layer-CRiwPzwz.js";import"./Text-CoYT9cqG.js";import"./ZIndexLayer-8McWmhTy.js";import"./index-DWPBd3i-.js";import"./index-Cy0wBl3y.js";import"./Label-StUx6drn.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CXHM-IUH.js";import"./redux-toolkit.esm-0De43w1e.js";import"./types-Dmrlnlkv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-bwHkRj0d.js";import"./index-CYYu7S4W.js";import"./index-Dv7npdy9.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-Dbmecuay.js";import"./RechartsWrapper-YBpA41H_.js";import"./index-CsrZZ_zF.js";import"./fillDefinitions-BFQqTcMD.js";import"./CartesianChart-Djvb03Fq.js";import"./chartDataContext-B4WNEP4W.js";import"./CategoricalChart-CQeJqlfL.js";import"./getRadiusAndStrokeWidthFromDot-BJsWYVNI.js";import"./Curve-OYZ7g0vV.js";import"./step-FMnmXl-r.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D9s8jrA5.js";import"./dataEntryStyles-BPHk6Qbq.js";import"./ActivePoints-X3E8bzGo.js";import"./Dot-CSd5jRk5.js";import"./activeStyles-DYhY8xvU.js";import"./useAnimationId-BV59BaLP.js";import"./Symbols-Bg34TerX.js";import"./symbol-zCgG2tcX.js";import"./ErrorBarContext-C_KDgTYM.js";import"./SetGraphicalItem-BWxDUOSB.js";import"./ActiveShapeUtils-DGSU0Jes.js";import"./useEffectiveDataKey-BLLfRAuF.js";import"./getUniqPayload-BVC67vtK.js";import"./uniqBy-BkoGgXu1.js";import"./iteratee-BPRxDx8f.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BWrI1uAz.js";import"./Rectangle-AsLuRiz9.js";import"./util-Dxo8gN5i.js";import"./Sector-C3iRuBA1.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
