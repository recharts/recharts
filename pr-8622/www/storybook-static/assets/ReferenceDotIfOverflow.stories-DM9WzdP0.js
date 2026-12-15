import{R as e}from"./iframe-C045b97_.js";import{R as m}from"./zIndexSlice-CUGTgTRL.js";import{C as s}from"./ComposedChart-r4Mk1O-U.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BjBEuQKs.js";import{X as f}from"./XAxis-CTG_vPGs.js";import{Y as l}from"./YAxis-0rWQzQ9_.js";import{R as d}from"./ReferenceDot-B8BQUGGN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Cw5hPn.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BAf6EHAk.js";import"./index-Co97z7da.js";import"./index-BLdZTOCx.js";import"./RechartsWrapper-BRblSMFy.js";import"./axisSelectors-B1vzaFTB.js";import"./polarAxisSelectors-Cih1s9j3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CB3dQIh5.js";import"./index-BEa3bH68.js";import"./renderedTicksSlice-DFxxuamw.js";import"./index-CgzoDGXe.js";import"./fillDefinitions-D4D1ctI8.js";import"./CartesianChart-D06Ksf-z.js";import"./chartDataContext-C_48pjhs.js";import"./CategoricalChart-DvdJLOEG.js";import"./CartesianAxis-BwACzoht.js";import"./tags-1ets24TJ.js";import"./Layer-Dhd6qB_4.js";import"./Text-DScYN5Jc.js";import"./ZIndexLayer-DBn4yI0J.js";import"./Label-Bki_M3De.js";import"./types-vgBtEILQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-BVrwjp3Z.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
