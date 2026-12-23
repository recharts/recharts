import{R as e}from"./iframe-LefvSoNK.js";import{R as m}from"./zIndexSlice-C_nK-t-C.js";import{C as s}from"./ComposedChart-CNDUhNQ4.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-ChqZRtpu.js";import{X as f}from"./XAxis-BGv9sX39.js";import{Y as l}from"./YAxis-An5689he.js";import{R as d}from"./ReferenceDot-D1jrjxDF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CO2rA0Bu.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-KZUeoIG1.js";import"./index-DCkvlVgU.js";import"./index-do7iuxFW.js";import"./RechartsWrapper-CevNS88N.js";import"./axisSelectors-vQPYgHzB.js";import"./polarAxisSelectors-DVImMmtM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CsH8D5PT.js";import"./index-B6XZGW2C.js";import"./renderedTicksSlice-Dyv2GNu5.js";import"./index-DuKIsmWz.js";import"./fillDefinitions-CuZEFoTO.js";import"./CartesianChart-DQq12C2v.js";import"./chartDataContext-DuOm4-xz.js";import"./CategoricalChart-BG0d4-ob.js";import"./CartesianAxis-B9dX2m2I.js";import"./tags-1ets24TJ.js";import"./Layer-DDBMmhLz.js";import"./Text-D34iMlhp.js";import"./ZIndexLayer-Cy8qgqE6.js";import"./Label-D-zbDj6P.js";import"./types-BFpcLIL8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-Cwpfs0Z5.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
