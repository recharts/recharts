import{R as e}from"./iframe-CO3UCSAc.js";import{R as m}from"./zIndexSlice-d6pTsHzp.js";import{C as s}from"./ComposedChart-Hyz0udBU.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-C18Ocku-.js";import{X as f}from"./XAxis-DXZMGDyx.js";import{Y as l}from"./YAxis-Oxe6mgJu.js";import{R as d}from"./ReferenceDot-DSEdPhlI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CM3ZDzuK.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C-Puf2OE.js";import"./index-BEKGBnKF.js";import"./index-DuNkki4X.js";import"./RechartsWrapper-CE8GNbIV.js";import"./axisSelectors-CuuzA6sc.js";import"./polarAxisSelectors-BZzT8Pvg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-wtMlVfUj.js";import"./index-BfD2oU_C.js";import"./index-D4QkNt6n.js";import"./renderedTicksSlice-Br1wHPHE.js";import"./index-Da_L_DUA.js";import"./fillDefinitions-X7wLCVrW.js";import"./CartesianChart-BpLXo0Nw.js";import"./chartDataContext-Be6nBYjg.js";import"./CategoricalChart-y-juOPtK.js";import"./CartesianAxis-RDrxPGgg.js";import"./Layer-BBXpV0x3.js";import"./Text-C-CTzMyY.js";import"./ZIndexLayer-B-kJykiW.js";import"./Label-BAdXAjJe.js";import"./types-hONSiQOL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Dot-flVmehON.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
