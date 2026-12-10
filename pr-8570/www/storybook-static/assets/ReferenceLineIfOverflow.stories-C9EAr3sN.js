import{R as e}from"./iframe-CqPV2Tyq.js";import{R as a}from"./zIndexSlice-O3QGWWMf.js";import{C as p}from"./ComposedChart-DFeg3wlT.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CGCcz5Q5.js";import{X as f}from"./XAxis-B9cMhATV.js";import{Y as l}from"./YAxis-DfVeoy15.js";import{L as d}from"./Line-BbVv__wh.js";import{R as h}from"./ReferenceLine-Clc9mh3H.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gjMdEily.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B3z6cWeT.js";import"./index-D_Q2XeCQ.js";import"./index-DE-ZQC7t.js";import"./RechartsWrapper-CNyzlz3h.js";import"./axisSelectors-Jhv_XqmM.js";import"./polarAxisSelectors-DxKhyATF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XB-vK-oZ.js";import"./index-CcF9kbm7.js";import"./renderedTicksSlice-ttIgFtmj.js";import"./index-CzyPUHf3.js";import"./fillDefinitions-DFHzZppa.js";import"./CartesianChart-DatPIPDQ.js";import"./chartDataContext-B_9Ff40A.js";import"./CategoricalChart-BJU9YpiL.js";import"./CartesianAxis-BDYL--XL.js";import"./tags-1ets24TJ.js";import"./Layer-UDvDtKpB.js";import"./Text-CCs1SfUo.js";import"./ZIndexLayer-Dmmu16FV.js";import"./Label-DKrW96wM.js";import"./types-D8BYeHTA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-So0Cn4JI.js";import"./Curve-2UyjlI20.js";import"./step-DbeOjWgv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C4slUqJ8.js";import"./dataEntryStyles-CoNjy46n.js";import"./ActivePoints-B9FjL39k.js";import"./Dot-DtppiAxU.js";import"./activeStyles-CbvyKV33.js";import"./Symbols-LIK1cFrB.js";import"./symbol-IKFsiG9o.js";import"./ErrorBarContext-DdwFP5Ye.js";import"./SetGraphicalItem-AEzuk5Ff.js";import"./ActiveShapeUtils-BviyHGCr.js";import"./useEffectiveDataKey-D4BpfoUQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
