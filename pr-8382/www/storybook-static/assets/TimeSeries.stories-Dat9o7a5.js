import{R as e}from"./iframe-Dj_jyNx9.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-B7D7geMR.js";import{R as h}from"./zIndexSlice-BweGKyOq.js";import{C as g}from"./ComposedChart-Br7mScJv.js";import{L as x}from"./Line-CXKzK9Ob.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-B3wD0meM.js";import{T as V}from"./Tooltip-BTIlIlor.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-NorcM_GI.js";import"./get-cmkoey9f.js";import"./CartesianAxis-Bb3Y-RiS.js";import"./Layer-0zn_caeS.js";import"./Text-C6uNocyP.js";import"./ZIndexLayer-CBArRGuY.js";import"./index-BBhTvt05.js";import"./index-Bidi0iQG.js";import"./Label-Ch_p7Wue.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-iA3nfkjA.js";import"./redux-toolkit.esm-BXB3QDcS.js";import"./types-Bs21hPlZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-38i3FiGS.js";import"./index-XDyR4fYS.js";import"./index-BHWWOqam.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-CQ2jeVxW.js";import"./RechartsWrapper-D-0V28Kd.js";import"./index-ILBBlly6.js";import"./fillDefinitions-DjC1gCEn.js";import"./CartesianChart-Bl1ubf3R.js";import"./chartDataContext-lvssOc74.js";import"./CategoricalChart-D5xZKRjA.js";import"./getRadiusAndStrokeWidthFromDot-B5OseHYW.js";import"./Curve-CUbJnxiZ.js";import"./step-Bzut3sQT.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Dz8G3Bk5.js";import"./dataEntryStyles-B7bAlb4j.js";import"./ActivePoints-BO1j-2mo.js";import"./Dot-CT-diDX8.js";import"./activeStyles-DKAjBg0h.js";import"./useAnimationId-Cj56bE-D.js";import"./Symbols-DpUhSFS5.js";import"./symbol-DlGq23zT.js";import"./ErrorBarContext-C3q5QobQ.js";import"./SetGraphicalItem-Bc-2e3rW.js";import"./ActiveShapeUtils-w3zl02UW.js";import"./useEffectiveDataKey-Bpited_n.js";import"./getUniqPayload-DYGxnNFK.js";import"./uniqBy-B_z58sRf.js";import"./iteratee-BECqPkZ3.js";import"./isArguments-D_mRQkS-.js";import"./Cross-gxFS-eXH.js";import"./Rectangle-Dt2mGkGx.js";import"./util-Dxo8gN5i.js";import"./Sector-DGysZywB.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
