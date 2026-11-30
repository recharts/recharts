import{R as e}from"./iframe-DPZ7261C.js";import{R as a}from"./zIndexSlice-ClFFxSep.js";import{C as p}from"./ComposedChart-DuBLGpjy.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-D10fGKrN.js";import{X as f}from"./XAxis-5hOOxY2A.js";import{Y as l}from"./YAxis-CKS82LtM.js";import{L as d}from"./Line-CimQw_Oe.js";import{R as h}from"./ReferenceLine-B4T3NRiu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BOEiL9p7.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm--FsaCbQU.js";import"./index-CT0T4gGu.js";import"./index-BCqedBB7.js";import"./RechartsWrapper-IMUyoUwK.js";import"./axisSelectors-BQFU3JT-.js";import"./polarAxisSelectors-Cqh-s8Iu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WUUfLezB.js";import"./index-GE5QqDRN.js";import"./index-BisMcsd8.js";import"./renderedTicksSlice-D5JQ6VCZ.js";import"./index-CmBUTU9N.js";import"./fillDefinitions-Dd2L0aeX.js";import"./CartesianChart-Bi0rwh2F.js";import"./chartDataContext-DDwGmNwY.js";import"./CategoricalChart-B9BbZpj4.js";import"./CartesianAxis-r5rq4IJl.js";import"./Layer-CXWtDzVy.js";import"./Text-Btx8V-bM.js";import"./ZIndexLayer-zor8vGua.js";import"./Label-BatKWQrk.js";import"./types-D3v6C0vl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-w9Tv3oRj.js";import"./Curve-B1-h177o.js";import"./step-jECMUAh0.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Cgw3cHkN.js";import"./ActivePoints-COg1rymg.js";import"./Dot-DrclzESb.js";import"./activeStyles-Cn-22yhV.js";import"./useAnimationId-CQOQthIh.js";import"./Symbols-MDDijgHC.js";import"./symbol-D2mk9cTO.js";import"./ErrorBarContext-BtmpYc33.js";import"./SetGraphicalItem-DQWw8R5Y.js";import"./ActiveShapeUtils-BfwQrST3.js";import"./useEffectiveDataKey-BDd8J9w0.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
