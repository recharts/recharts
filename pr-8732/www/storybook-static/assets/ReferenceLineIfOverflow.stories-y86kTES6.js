import{R as e}from"./iframe-DyFetW5w.js";import{R as a}from"./zIndexSlice-Ddc6C3q0.js";import{C as p}from"./ComposedChart-OKxZ65Mm.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CW3GtrqY.js";import{X as f}from"./XAxis-2VtJb8pP.js";import{Y as l}from"./YAxis-BU9brIbF.js";import{L as d}from"./Line-PqTYCF-B.js";import{R as h}from"./ReferenceLine-BZfZXmGl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CfRCJV1q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B1IpTwdU.js";import"./index-BQ3Rz-tG.js";import"./index-BvtZ_X-6.js";import"./RechartsWrapper-BvSwpmqt.js";import"./axisSelectors-B0_5qVWY.js";import"./polarAxisSelectors-BHm-uozl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cfz7Gbn2.js";import"./index-Cb8suMd7.js";import"./renderedTicksSlice-Bp82PSWx.js";import"./index-DFBoAGe5.js";import"./fillDefinitions-DE_A2Ax9.js";import"./CartesianChart-Dz_TJMaw.js";import"./chartDataContext-Cznh_SgX.js";import"./CategoricalChart-Dpx4AEX7.js";import"./CartesianAxis-BmUBhi8Y.js";import"./tags-1ets24TJ.js";import"./Layer-CPamdrbh.js";import"./Text-B6qlCO7O.js";import"./ZIndexLayer-DrJMaxo1.js";import"./Label-DLByBd9m.js";import"./types-D9nOFvk5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-BjDM4I8G.js";import"./dataEntryStyles-BwPkk0U4.js";import"./Curve-D4ux9yCy.js";import"./step-CWnz5FNz.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ygHi6mF3.js";import"./ActivePoints-BBBtG2oC.js";import"./Dot-DD8vlKik.js";import"./Symbols-C3UFJadN.js";import"./symbol-BowC6ugy.js";import"./activeStyles-7VSGqtIQ.js";import"./ErrorBarContext-St-dJY5v.js";import"./SetGraphicalItem-XUjEkQZI.js";import"./ActiveShapeUtils-BYuE45s0.js";import"./useEffectiveDataKey-BINaR3Xe.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
