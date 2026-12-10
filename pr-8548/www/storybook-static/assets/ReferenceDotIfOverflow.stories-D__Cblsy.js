import{R as e}from"./iframe-CUqUbypN.js";import{R as m}from"./zIndexSlice-lC-_4PIL.js";import{C as s}from"./ComposedChart-BnnKnLw6.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Cy32Imsi.js";import{X as f}from"./XAxis-Bw2ULL2n.js";import{Y as l}from"./YAxis-BeusLg1P.js";import{R as d}from"./ReferenceDot-DH6lLvbr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CuxzPoai.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CF3XCepy.js";import"./index-Be0ChJgE.js";import"./index-CakDLVN9.js";import"./RechartsWrapper-DbmU80Rr.js";import"./axisSelectors-C1s2Rc9T.js";import"./polarAxisSelectors-B640eVEr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C1dbBySf.js";import"./index-BIIjk4Mw.js";import"./renderedTicksSlice-C_aymDY6.js";import"./index-E4o02hlo.js";import"./fillDefinitions-Je4cSJw2.js";import"./CartesianChart-Dxg8urf9.js";import"./chartDataContext-lgh5OIAI.js";import"./CategoricalChart-BWOx6MaM.js";import"./CartesianAxis-LEAmvGk9.js";import"./tags-1ets24TJ.js";import"./Layer-8rtJ-vac.js";import"./Text-cDvGv4tx.js";import"./ZIndexLayer-cTNMPcUz.js";import"./Label-B1xfWxoz.js";import"./types-DJz07Q7u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-DExCjN5E.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
