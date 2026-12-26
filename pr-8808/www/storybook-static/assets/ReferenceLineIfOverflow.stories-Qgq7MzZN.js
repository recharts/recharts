import{R as e}from"./iframe-Bgj4at4F.js";import{R as a}from"./zIndexSlice-u8ZIlwen.js";import{C as p}from"./ComposedChart-BnWG3TGS.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-81FXipz9.js";import{X as f}from"./XAxis-CJNLUuJp.js";import{Y as l}from"./YAxis-spnfPfQo.js";import{L as d}from"./Line-DHQJliAl.js";import{R as h}from"./ReferenceLine-BdABmVWA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DAyv3K1w.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BACapvj0.js";import"./index-DYk5A3D5.js";import"./index-BjyijXbq.js";import"./RechartsWrapper-BEZ-Wmag.js";import"./axisSelectors-DN6JPRO7.js";import"./polarAxisSelectors-C6sbGXlA.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-yaoyW1mg.js";import"./index-BQeuJ9cU.js";import"./renderedTicksSlice-DbQ_tojj.js";import"./index-mpV7nhNA.js";import"./fillDefinitions-BrNxpnxz.js";import"./CartesianChart-BTUitnaf.js";import"./chartDataContext-CN1ytR4V.js";import"./CategoricalChart-BbQRJscl.js";import"./CartesianAxis-DFaOu9x3.js";import"./tags-1ets24TJ.js";import"./Layer-CMxgPNq9.js";import"./Text-ff-xIzoB.js";import"./ZIndexLayer-UOpz8Qct.js";import"./Label-C67ytEcV.js";import"./types-DJkedUzp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BlKpQXLB.js";import"./step-BQ_8xeTq.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-D07PK0xZ.js";import"./useAnimationId-CtRPExwq.js";import"./dataEntryStyles-BXFG5mdI.js";import"./ActivePoints-c_7aY7Mo.js";import"./Dot-DNArOqA0.js";import"./Symbols-BNDoJlWQ.js";import"./symbol-CGN_RRTw.js";import"./activeStyles-CoDN-nuA.js";import"./ErrorBarContext-DgfjeAvq.js";import"./SetGraphicalItem-L6OcSY8l.js";import"./useIsDotOffScreen-BU-hM9Cy.js";import"./ActiveShapeUtils-CjU5FxJ9.js";import"./useEffectiveDataKey-B2nzJqqd.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ye={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},xe=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,xe as __namedExportsOrder,ye as default};
