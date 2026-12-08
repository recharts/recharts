import{R as e}from"./iframe-DMakdxM6.js";import{R as s}from"./zIndexSlice-DeJ7FYpI.js";import{C as p}from"./ComposedChart-CQO4yAki.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-QcdaU7w6.js";import{X as d}from"./XAxis-DFsSEinm.js";import{Y as l}from"./YAxis-BwLFi944.js";import{R as h}from"./ReferenceArea-Dv1a5XVV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BuhghYSj.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CyUdSqiu.js";import"./index-BQRSkjZp.js";import"./index-D2qlnCo4.js";import"./RechartsWrapper-Q5H2VfGH.js";import"./axisSelectors-WENo5QRp.js";import"./polarAxisSelectors-B5SFTKLF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BtrbAHDc.js";import"./index-B6sUmlMp.js";import"./index-BOWB3x8a.js";import"./renderedTicksSlice-ChPqYYEo.js";import"./index-h0lwOxU2.js";import"./fillDefinitions-CM3HltFv.js";import"./CartesianChart-D3X3ztKr.js";import"./chartDataContext-CKUis0wb.js";import"./CategoricalChart-CMDkm3bl.js";import"./CartesianAxis-DryXgfbf.js";import"./Layer-BJWww1dk.js";import"./Text-t0zdh4mb.js";import"./ZIndexLayer-BqYQk_Ku.js";import"./Label-ClCST0FP.js";import"./types-CgcVjWWX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-Dhls8Aqj.js";import"./useAnimationId-b11mOlDh.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,ee={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},te=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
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
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,te as __namedExportsOrder,ee as default};
