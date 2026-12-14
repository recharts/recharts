import{R as e}from"./iframe-BA7QVXxN.js";import{R as a}from"./zIndexSlice-D7bKUk46.js";import{C as p}from"./ComposedChart-DLjemauP.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DmdE1kc2.js";import{X as f}from"./XAxis-BULU5HBQ.js";import{Y as l}from"./YAxis-Bl6GVANv.js";import{L as d}from"./Line-CsJ_MigH.js";import{R as h}from"./ReferenceLine-CnEC82z2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps--2i8RZVc.js";import"./get-BEUZq02C.js";import"./redux-toolkit.esm-afpcqKSV.js";import"./index-BOcqNRJz.js";import"./index-B9FJ5wZc.js";import"./RechartsWrapper-BXkkRg2P.js";import"./axisSelectors-DltkTFPT.js";import"./polarAxisSelectors-B8UrhRk2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BJE1Y8ue.js";import"./index-D8uoLT-K.js";import"./renderedTicksSlice-CclRmuhF.js";import"./index-CC6ZpizU.js";import"./fillDefinitions-D7jSW3ok.js";import"./CartesianChart-C5w5tOup.js";import"./chartDataContext-BuLZY6ZL.js";import"./CategoricalChart-CpqbXFiQ.js";import"./CartesianAxis-CfEfi_iB.js";import"./eq-CA6iUFeE.js";import"./Layer-_jU1rCNQ.js";import"./Text-DHpvhkL_.js";import"./ZIndexLayer-s2q93Su0.js";import"./Label-DR6-Bkx1.js";import"./types-DnW5PG-1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-C7HJOKF3.js";import"./Curve-BqxecDZ9.js";import"./step-Bv2MaE0e.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BE1tZxJY.js";import"./dataEntryStyles-BiGy_yfU.js";import"./ActivePoints-BIT9xbct.js";import"./Dot-Cpls8Ybw.js";import"./activeStyles-DGkfXEZk.js";import"./Symbols-CfVIu7XR.js";import"./symbol-DUkR3_hJ.js";import"./ErrorBarContext-Cx8Yn_fi.js";import"./SetGraphicalItem-DqL0jH5r.js";import"./ActiveShapeUtils-DAFZx3Ui.js";import"./useEffectiveDataKey-Chtbfbi_.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
