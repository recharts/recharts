import{R as e}from"./iframe-CyvoaI2f.js";import{R as a}from"./zIndexSlice-CGdKvN4K.js";import{C as p}from"./ComposedChart-Bwf12E9s.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DGuf_pxJ.js";import{X as f}from"./XAxis-O1fRNMI6.js";import{Y as l}from"./YAxis-vhqD3-qA.js";import{L as d}from"./Line-Zkx-cl-1.js";import{R as h}from"./ReferenceLine-Ci9qrpll.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B3P8KgWf.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BqO2-zUB.js";import"./index-DbPkahKc.js";import"./index-CEkrjN3B.js";import"./RechartsWrapper-Ivm-EEpG.js";import"./axisSelectors-BEIGaEfo.js";import"./polarAxisSelectors-BngJLi7e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnODAJH8.js";import"./index-DkLM7zWQ.js";import"./index-CQdWwqEM.js";import"./renderedTicksSlice-DBzrDIdk.js";import"./index-BH-KSbeg.js";import"./fillDefinitions-2Zv1ZAWC.js";import"./CartesianChart-Blj9tGXq.js";import"./chartDataContext-DFHOgXkE.js";import"./CategoricalChart-C9EtXMgw.js";import"./CartesianAxis-_1UlOf_k.js";import"./Layer-CYobZGeM.js";import"./Text-C43DqgnQ.js";import"./ZIndexLayer-C9S8FOQB.js";import"./Label-CkoehWAX.js";import"./types-BBMl7UTi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-COXdcGAE.js";import"./Curve-DMVxi_K9.js";import"./step-9SMXsRB3.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BFDD8TpH.js";import"./ActivePoints-Bm7v5H0r.js";import"./Dot-MpT8XidL.js";import"./activeStyles-zCSCKdVv.js";import"./useAnimationId-B-7ZAcIp.js";import"./Symbols-DkFMCqQM.js";import"./symbol-DiVMVHG8.js";import"./ErrorBarContext-DbtUG1lq.js";import"./SetGraphicalItem-gL808_3Y.js";import"./ActiveShapeUtils-BJVSDH9z.js";import"./useEffectiveDataKey-RWOyBAqL.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
