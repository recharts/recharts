import{R as e}from"./iframe-DKHvUdoo.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-s4tpgkls.js";import{R as h}from"./zIndexSlice-Dqc8ejOg.js";import{C as g}from"./ComposedChart-CzLjwplh.js";import{L as x}from"./Line-IhvL1hNT.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-CQnKSnB6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8A4RDoi.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-UE_degwi.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BN5qzxzM.js";import"./index-DjMRhHSR.js";import"./index-Ct3VeI2H.js";import"./Layer-9DOU7S1-.js";import"./Text-C4u3QOcr.js";import"./ZIndexLayer-BFlquoP7.js";import"./Label-VuGrtqZg.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-D_gjDqDo.js";import"./types-DXlEpXQg.js";import"./getTicks-qUU0jrDV.js";import"./zoomAnimationRegistry-Cl01_Agu.js";import"./renderedTicksSlice-68GQ9tSi.js";import"./index-CwuQLx6h.js";import"./index-04Yn_JrK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-n76b2JY1.js";import"./RechartsWrapper-CtcNwQtM.js";import"./index--YR6MJbv.js";import"./fillDefinitions-BEh7Z2kv.js";import"./CartesianChart-dqrmwCbb.js";import"./chartDataContext-VyTg330r.js";import"./CategoricalChart-CHYKyhXr.js";import"./once-Cymp7K-m.js";import"./Curve-Dpff-F4o.js";import"./step-oXDK_IO0.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BaAuwR9k.js";import"./dataEntryStyles-BpJ6m5nT.js";import"./ActivePoints-D-pnh7tE.js";import"./Dot-D0kHgRbp.js";import"./Symbols-BVVdmBB_.js";import"./symbol-DTDPHrPA.js";import"./activeStyles-Dk15vKRI.js";import"./ErrorBarContext-BWbLXZL0.js";import"./SetGraphicalItem-BAY-wXNw.js";import"./useIsDotOffScreen-BynIG1L_.js";import"./ActiveShapeUtils-CUIY_ln-.js";import"./useEffectiveDataKey-Vn8zYJlC.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bbbyzgge.js";import"./Rectangle-AXEoGgo-.js";import"./util-Dxo8gN5i.js";import"./Sector-Dub1Bs6_.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
