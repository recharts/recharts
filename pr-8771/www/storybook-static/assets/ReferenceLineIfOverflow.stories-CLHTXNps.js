import{R as e}from"./iframe-CdmKVKup.js";import{R as a}from"./zIndexSlice-DLK93bH5.js";import{C as p}from"./ComposedChart-DaTvQ1KI.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DuSORJVm.js";import{X as f}from"./XAxis-C86RG4tW.js";import{Y as l}from"./YAxis-C00Td-HU.js";import{L as d}from"./Line-ct4yttus.js";import{R as h}from"./ReferenceLine-BiqM1VBo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7UQS-1N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C_P_-xdl.js";import"./index-CRTyiZso.js";import"./index-9s2VUEJp.js";import"./RechartsWrapper-BEqP90hR.js";import"./axisSelectors-yB8PtqwF.js";import"./polarAxisSelectors-Cj8iqi9S.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BlxxfzDd.js";import"./index-BjbBbt99.js";import"./renderedTicksSlice-CipqmnIo.js";import"./index-DZwvze5b.js";import"./fillDefinitions-BsL3Auiy.js";import"./CartesianChart-BHmVoZli.js";import"./chartDataContext-DKZK1zbk.js";import"./CategoricalChart-BZA1y9vt.js";import"./zoomAnimationRegistry-CMcA6lnY.js";import"./CartesianAxis-DRC3ksf_.js";import"./tags-1ets24TJ.js";import"./Layer-C84dHiFW.js";import"./Text-D5yoEbKw.js";import"./ZIndexLayer-XEloFh4Z.js";import"./Label-DI0eTTYm.js";import"./types-DZtz1KCU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-DWyYLhkt.js";import"./dataEntryStyles-CZVUVQtw.js";import"./Curve-DBhkkVTP.js";import"./step-CMoEx6fJ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DP4tYfQD.js";import"./ActivePoints-TOxDt25C.js";import"./Dot-Bt9LGwYr.js";import"./Symbols-BgcAJti4.js";import"./symbol-D1uDLqx8.js";import"./activeStyles-BpffViCp.js";import"./ErrorBarContext-ByWxfvwF.js";import"./SetGraphicalItem-BnG5bG0g.js";import"./ActiveShapeUtils-CbZrbTzA.js";import"./useEffectiveDataKey-bHgcV8N-.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ye as __namedExportsOrder,ve as default};
