import{R as e}from"./iframe-b3c8XMiK.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Hr2Wlf_k.js";import{R as h}from"./zIndexSlice-DqdzlU5T.js";import{C as g}from"./ComposedChart-CuoVFGDE.js";import{L as x}from"./Line-ooO-JtJy.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-pWxB3XT3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyuGKWBj.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-YBQaZJKr.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BYJPbco8.js";import"./index-NGkegpS8.js";import"./index-CYp_lvou.js";import"./Layer-C3VZPYIO.js";import"./Text-DrakllfA.js";import"./ZIndexLayer-cIKW-WSg.js";import"./Label-3bc6Oc_9.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BqJNacLo.js";import"./types-B3sod7lZ.js";import"./getTicks-DRkDubB9.js";import"./zoomAnimationRegistry-Jj4-I-0z.js";import"./renderedTicksSlice-BvBH3O9d.js";import"./index-CyNuLLO6.js";import"./index-DvrCbR8Y.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-BRgO3YR_.js";import"./RechartsWrapper-Cf3noB5M.js";import"./index-Dsl9G0jq.js";import"./fillDefinitions-CZEHbT0u.js";import"./CartesianChart-4MvSQ8El.js";import"./chartDataContext-Cm78dVAo.js";import"./CategoricalChart-C22DGL23.js";import"./once-Cymp7K-m.js";import"./Curve-BcRsX9aD.js";import"./step-De5UXAZU.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DZEWFIWf.js";import"./dataEntryStyles-Cqo59t8y.js";import"./ActivePoints-DqpUZwx8.js";import"./Dot-CCDALo2-.js";import"./Symbols-DeX7mcqx.js";import"./symbol-AoOBQK-S.js";import"./activeStyles-DOIDaLfL.js";import"./ErrorBarContext-WyeJqkv9.js";import"./SetGraphicalItem-B2HacDrs.js";import"./useIsDotOffScreen-D_ZC534y.js";import"./ActiveShapeUtils-DYTQSw2y.js";import"./useEffectiveDataKey-BPvE9sCH.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-2xGpdQ1v.js";import"./Rectangle-BC9jsPZ2.js";import"./util-Dxo8gN5i.js";import"./Sector-A789gQFm.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
