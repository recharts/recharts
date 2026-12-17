import{R as e}from"./iframe-P8ovW-_7.js";import{R as a}from"./zIndexSlice-mKppo-OL.js";import{C as p}from"./ComposedChart-DNROcSsp.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DA50-rKP.js";import{X as f}from"./XAxis-DUPr5x5Q.js";import{Y as l}from"./YAxis-DAFuV79q.js";import{L as d}from"./Line-D2YSjpL3.js";import{R as h}from"./ReferenceLine-BWBayWIR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dkz5wpj6.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DR4kJMNV.js";import"./index-CodwTNbe.js";import"./index-x7ax77-B.js";import"./RechartsWrapper-DUP1gual.js";import"./axisSelectors-C0BNGVLs.js";import"./polarAxisSelectors-BoWy9YW3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Ch9uENXO.js";import"./index-CN0znjB6.js";import"./renderedTicksSlice-D4rKNl5g.js";import"./index-B3VeuVSS.js";import"./fillDefinitions-v8udK-mX.js";import"./CartesianChart-DLAVGbek.js";import"./chartDataContext-CAAsOZyQ.js";import"./CategoricalChart-Dou6nFdI.js";import"./CartesianAxis-C1UUB0s3.js";import"./tags-1ets24TJ.js";import"./Layer-BKBohMe5.js";import"./Text-D_PTffIw.js";import"./ZIndexLayer-Cr0fNRdm.js";import"./Label-efrstdxO.js";import"./types-ChVOpep4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-DF8W743d.js";import"./dataEntryStyles-fSTlXJHJ.js";import"./Curve-BU6FQ8vc.js";import"./step-CmGqtx4F.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D0XDwsB0.js";import"./ActivePoints-BLc4ot4W.js";import"./Dot-DxiZ0UXu.js";import"./Symbols-9xSJn1_v.js";import"./symbol-Ckrif7dd.js";import"./activeStyles-Btme3yUx.js";import"./ErrorBarContext-BcNzdga2.js";import"./SetGraphicalItem-BmHnZ3PX.js";import"./ActiveShapeUtils-bWKfjmYB.js";import"./useEffectiveDataKey-B6Y2-BiT.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
