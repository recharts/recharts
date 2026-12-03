import{R as e}from"./iframe-de_iHg7s.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CaU4Jfox.js";import{R as h}from"./zIndexSlice-BxYYqZ07.js";import{C as g}from"./ComposedChart-EO92AtHg.js";import{L as x}from"./Line-YuHl-Tke.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DK4LpQ2Y.js";import{T as V}from"./Tooltip-DWwUZdF6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B3y8yVXc.js";import"./get-cmkoey9f.js";import"./CartesianAxis-Bj6NpR-L.js";import"./Layer-D47fj02h.js";import"./Text-CRBpC81N.js";import"./ZIndexLayer-DR-wNcjM.js";import"./index-DVX_qNoT.js";import"./index-DSF_1H5X.js";import"./Label-CVnnmEII.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-1GuFaS2O.js";import"./redux-toolkit.esm-D33U7jXK.js";import"./types-DjcqQXp1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-AjKaEQMd.js";import"./index-DYoePCKx.js";import"./index-CW8QIe0z.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-CNVKbFNz.js";import"./RechartsWrapper-Bq99EamB.js";import"./index-Ck8bdvFQ.js";import"./fillDefinitions-CPXFx2mX.js";import"./CartesianChart-9gDdvWTT.js";import"./chartDataContext-CAsA25n0.js";import"./CategoricalChart-DAms0fKp.js";import"./getRadiusAndStrokeWidthFromDot-C1S3NjuI.js";import"./Curve-BXFWVWVT.js";import"./step-BNKaQq0S.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CpHDTsTc.js";import"./dataEntryStyles-B2IS8F-8.js";import"./ActivePoints-Bi29oxuk.js";import"./Dot-CHRS3fO4.js";import"./activeStyles-C0nKBMtR.js";import"./useAnimationId-DG6sRNYx.js";import"./Symbols-BDOrpCEX.js";import"./symbol-CvFcjDT6.js";import"./ErrorBarContext-DAmuLl83.js";import"./SetGraphicalItem-DnfpyR3Q.js";import"./ActiveShapeUtils-BT3KYPD3.js";import"./useEffectiveDataKey-C2sXqLJq.js";import"./getUniqPayload-CXQKupgw.js";import"./uniqBy-B4c4IAOS.js";import"./iteratee-CHWOz5-R.js";import"./isArguments-D_mRQkS-.js";import"./Cross-C_ZsxmKe.js";import"./Rectangle-CgiK43hB.js";import"./util-Dxo8gN5i.js";import"./Sector-BpG0b3p5.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
