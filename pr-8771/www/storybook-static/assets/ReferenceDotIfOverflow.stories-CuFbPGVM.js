import{R as e}from"./iframe-CdmKVKup.js";import{R as m}from"./zIndexSlice-DLK93bH5.js";import{C as s}from"./ComposedChart-DaTvQ1KI.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DuSORJVm.js";import{X as f}from"./XAxis-C86RG4tW.js";import{Y as l}from"./YAxis-C00Td-HU.js";import{R as d}from"./ReferenceDot-DadlhjTy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7UQS-1N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C_P_-xdl.js";import"./index-CRTyiZso.js";import"./index-9s2VUEJp.js";import"./RechartsWrapper-BEqP90hR.js";import"./axisSelectors-yB8PtqwF.js";import"./polarAxisSelectors-Cj8iqi9S.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BlxxfzDd.js";import"./index-BjbBbt99.js";import"./renderedTicksSlice-CipqmnIo.js";import"./index-DZwvze5b.js";import"./fillDefinitions-BsL3Auiy.js";import"./CartesianChart-BHmVoZli.js";import"./chartDataContext-DKZK1zbk.js";import"./CategoricalChart-BZA1y9vt.js";import"./zoomAnimationRegistry-CMcA6lnY.js";import"./CartesianAxis-DRC3ksf_.js";import"./tags-1ets24TJ.js";import"./Layer-C84dHiFW.js";import"./Text-D5yoEbKw.js";import"./ZIndexLayer-XEloFh4Z.js";import"./Label-DI0eTTYm.js";import"./types-DZtz1KCU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-Bt9LGwYr.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,ee={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},te=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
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
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,te as __namedExportsOrder,ee as default};
