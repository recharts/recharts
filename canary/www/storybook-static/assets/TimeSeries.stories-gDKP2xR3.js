import{R as e}from"./iframe-BUCaaPwV.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-dm4lZsU9.js";import{R as h}from"./zIndexSlice-DhTIWN_q.js";import{C as g}from"./ComposedChart-CRDe7QbS.js";import{L as x}from"./Line-y5Nu9nNB.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-CjJv0Pvn.js";import{T as V}from"./Tooltip-DNTfHIiS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-IX_e05.js";import"./get-cmkoey9f.js";import"./CartesianAxis-BgRe4vm_.js";import"./Layer-GAfpz1rX.js";import"./Text-nbccyvPv.js";import"./ZIndexLayer-Bz-3rI6H.js";import"./index-BaxmhJKU.js";import"./index-C7dgTIL3.js";import"./Label-BxD6yuJn.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BY038PlH.js";import"./redux-toolkit.esm-PMI8xjNM.js";import"./types-By6VhsdR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DldHbocl.js";import"./index-Cr3Wxoqe.js";import"./index-C9AsCQ_G.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-DLpUDzzi.js";import"./RechartsWrapper-CGEVyI3L.js";import"./index-B59ujjCG.js";import"./fillDefinitions-DvPuhSGg.js";import"./CartesianChart-qPCjrcs_.js";import"./chartDataContext-DDSeeurb.js";import"./CategoricalChart-C0woF-xG.js";import"./getRadiusAndStrokeWidthFromDot-DiZX1Epf.js";import"./Curve-C-i1JEvJ.js";import"./step-M4NNv8gf.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DcDDLgyI.js";import"./dataEntryStyles-CnvWZMMW.js";import"./ActivePoints-DraILuDn.js";import"./Dot-CVniAgbW.js";import"./activeStyles-CjjQsZxQ.js";import"./useAnimationId-Br1QCPeJ.js";import"./Symbols-5qe0FIQQ.js";import"./symbol-CTKvvtw8.js";import"./ErrorBarContext-u7ewWb3i.js";import"./SetGraphicalItem-BuUJ-Yta.js";import"./ActiveShapeUtils-73ig06lN.js";import"./useEffectiveDataKey-Bu1JGuRw.js";import"./getUniqPayload-Bw4VBuTZ.js";import"./uniqBy-B6NfA7mP.js";import"./iteratee-B-oEC0wI.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DUc6WDKX.js";import"./Rectangle-UlLxfJdQ.js";import"./util-Dxo8gN5i.js";import"./Sector-CRTKAbE8.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
