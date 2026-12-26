import{R as e}from"./iframe-b3c8XMiK.js";import{R as a}from"./zIndexSlice-DqdzlU5T.js";import{C as p}from"./ComposedChart-CuoVFGDE.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BzQx72Q_.js";import{X as f}from"./XAxis-Hr2Wlf_k.js";import{Y as l}from"./YAxis-BoBw0C8L.js";import{L as d}from"./Line-ooO-JtJy.js";import{R as h}from"./ReferenceLine-h8kCCZQW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyuGKWBj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BYJPbco8.js";import"./index-NGkegpS8.js";import"./index-CYp_lvou.js";import"./RechartsWrapper-Cf3noB5M.js";import"./axisSelectors-BRgO3YR_.js";import"./viewport-BqJNacLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CyNuLLO6.js";import"./index-DvrCbR8Y.js";import"./renderedTicksSlice-BvBH3O9d.js";import"./index-Dsl9G0jq.js";import"./fillDefinitions-CZEHbT0u.js";import"./CartesianChart-4MvSQ8El.js";import"./chartDataContext-Cm78dVAo.js";import"./CategoricalChart-C22DGL23.js";import"./getTicks-DRkDubB9.js";import"./Text-DrakllfA.js";import"./ZIndexLayer-cIKW-WSg.js";import"./CartesianAxis-YBQaZJKr.js";import"./tags-1ets24TJ.js";import"./Layer-C3VZPYIO.js";import"./Label-3bc6Oc_9.js";import"./types-B3sod7lZ.js";import"./zoomAnimationRegistry-Jj4-I-0z.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BcRsX9aD.js";import"./step-De5UXAZU.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DZEWFIWf.js";import"./dataEntryStyles-Cqo59t8y.js";import"./ActivePoints-DqpUZwx8.js";import"./Dot-CCDALo2-.js";import"./Symbols-DeX7mcqx.js";import"./symbol-AoOBQK-S.js";import"./activeStyles-DOIDaLfL.js";import"./ErrorBarContext-WyeJqkv9.js";import"./SetGraphicalItem-B2HacDrs.js";import"./useIsDotOffScreen-D_ZC534y.js";import"./ActiveShapeUtils-DYTQSw2y.js";import"./useEffectiveDataKey-BPvE9sCH.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,ue as __namedExportsOrder,xe as default};
