import{R as e}from"./iframe-DyFetW5w.js";import{R as m}from"./zIndexSlice-Ddc6C3q0.js";import{C as s}from"./ComposedChart-OKxZ65Mm.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CW3GtrqY.js";import{X as f}from"./XAxis-2VtJb8pP.js";import{Y as l}from"./YAxis-BU9brIbF.js";import{R as d}from"./ReferenceDot-BASWteaF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CfRCJV1q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B1IpTwdU.js";import"./index-BQ3Rz-tG.js";import"./index-BvtZ_X-6.js";import"./RechartsWrapper-BvSwpmqt.js";import"./axisSelectors-B0_5qVWY.js";import"./polarAxisSelectors-BHm-uozl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cfz7Gbn2.js";import"./index-Cb8suMd7.js";import"./renderedTicksSlice-Bp82PSWx.js";import"./index-DFBoAGe5.js";import"./fillDefinitions-DE_A2Ax9.js";import"./CartesianChart-Dz_TJMaw.js";import"./chartDataContext-Cznh_SgX.js";import"./CategoricalChart-Dpx4AEX7.js";import"./CartesianAxis-BmUBhi8Y.js";import"./tags-1ets24TJ.js";import"./Layer-CPamdrbh.js";import"./Text-B6qlCO7O.js";import"./ZIndexLayer-DrJMaxo1.js";import"./Label-DLByBd9m.js";import"./types-D9nOFvk5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-DD8vlKik.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
