import{R as e}from"./iframe-Dg0OApze.js";import{R as m}from"./zIndexSlice-K0e7cwq9.js";import{C as s}from"./ComposedChart-DxMf4MlY.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-PfkDJA2X.js";import{X as f}from"./XAxis-OHt9ZkEA.js";import{Y as l}from"./YAxis-CaSp2JFR.js";import{R as d}from"./ReferenceDot-Cig3kOEg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BvkwHEoc.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CcrmWfre.js";import"./index-5jeKbfy6.js";import"./index-DxA36lmE.js";import"./RechartsWrapper-5RbGqPKw.js";import"./axisSelectors-BLsVK6oK.js";import"./polarAxisSelectors-vhUwg9tu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BvnJW12I.js";import"./index-DvGm2h5c.js";import"./renderedTicksSlice-CkcYixV_.js";import"./index-Di9YHrPk.js";import"./fillDefinitions-CUXPHaAd.js";import"./CartesianChart-BuoCHduU.js";import"./chartDataContext-IXq7Ngsx.js";import"./CategoricalChart-Dl1KU4pe.js";import"./CartesianAxis-CCd7O-4U.js";import"./tags-1ets24TJ.js";import"./Layer-BUFgwAk8.js";import"./Text-ubYeNoFw.js";import"./ZIndexLayer-DZBLlcah.js";import"./Label-CgCHfKc1.js";import"./types-B1duOLJz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-4LyMEdVD.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
