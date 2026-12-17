import{R as e}from"./iframe-907sNDU3.js";import{R as m}from"./zIndexSlice-DTE8LQG9.js";import{C as s}from"./ComposedChart-BnyIQx48.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DmeslNiB.js";import{X as f}from"./XAxis-CTiE_ZSR.js";import{Y as l}from"./YAxis-Btq3stgF.js";import{R as d}from"./ReferenceDot-B54loVtX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQb9KGf3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-sp_fJ8Ch.js";import"./index-BlWQy6yo.js";import"./index-CZU1cPyU.js";import"./RechartsWrapper-aictW2A6.js";import"./axisSelectors-4tlX4jnB.js";import"./polarAxisSelectors-D3I2qHH8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DriHLeXy.js";import"./index-Cjw6Hrwz.js";import"./renderedTicksSlice-lkVVqiio.js";import"./index-V8yZtY5H.js";import"./fillDefinitions-DAC8CP0o.js";import"./CartesianChart-D5he_Zwi.js";import"./chartDataContext-CmnNcfq0.js";import"./CategoricalChart-DYhRUe23.js";import"./CartesianAxis-BivoNhED.js";import"./tags-1ets24TJ.js";import"./Layer-DfzB-Kw2.js";import"./Text-CnNhVp3y.js";import"./ZIndexLayer-CZq6WDEc.js";import"./Label-9CNaZkAj.js";import"./types-DsI446lN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-5HkX5HKI.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
