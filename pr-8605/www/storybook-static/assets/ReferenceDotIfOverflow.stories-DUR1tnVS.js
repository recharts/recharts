import{R as e}from"./iframe-BWdtJbf0.js";import{R as m}from"./zIndexSlice-B7Uh_EIc.js";import{C as s}from"./ComposedChart-DJZYB0z-.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DAFnyDXF.js";import{X as f}from"./XAxis-BtWUisAL.js";import{Y as l}from"./YAxis-CIS-qWGH.js";import{R as d}from"./ReferenceDot-B1Y3gniH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DwTns6YD.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-sjOeN9is.js";import"./index-DYXoLPHN.js";import"./index-B66D_5or.js";import"./RechartsWrapper-cwasEPMt.js";import"./axisSelectors-uhIQ_39r.js";import"./polarAxisSelectors-IybXEZQC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B09jsPts.js";import"./index-BMNF2pWm.js";import"./renderedTicksSlice-Duypr1AS.js";import"./index-D2pEAzhN.js";import"./fillDefinitions-Cr71Dm32.js";import"./CartesianChart-DrLeWgue.js";import"./chartDataContext-N4UxNLTm.js";import"./CategoricalChart-Zx9hFTAE.js";import"./CartesianAxis-BeFn1Grq.js";import"./tags-1ets24TJ.js";import"./Layer-C1t-S7A0.js";import"./Text-CKDLHote.js";import"./ZIndexLayer-vVjd5Ptq.js";import"./Label-CjdgoBcW.js";import"./types-wog1L1fg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-BRq1e-cA.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
