import{R as e}from"./iframe-JM72F1Sa.js";import{R as a}from"./zIndexSlice-B9GomPeq.js";import{C as p}from"./ComposedChart-BGxbValX.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CcOMk0Pt.js";import{X as f}from"./XAxis-CJlrnCfv.js";import{Y as l}from"./YAxis-E9cMDzmW.js";import{L as d}from"./Line-Ggldaya3.js";import{R as h}from"./ReferenceLine-D0zd8NoN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DLkgwWUp.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CyNCZEXq.js";import"./index-DpywHXEf.js";import"./index-BXSvCEQ0.js";import"./RechartsWrapper-BoH10ey3.js";import"./axisSelectors-BruZzWIN.js";import"./viewport-DhOfJVBU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bbp20cez.js";import"./index-DjHkISQa.js";import"./renderedTicksSlice-oayBxs1M.js";import"./index-D5xuqwQA.js";import"./fillDefinitions-Dyvj0SXi.js";import"./CartesianChart-COuM1E7f.js";import"./chartDataContext-CZcPGBe6.js";import"./CategoricalChart-BPAtCmB_.js";import"./getTicks-JOIZ3cNE.js";import"./Text-B2IPzFVf.js";import"./ZIndexLayer-DyZBrmW-.js";import"./CartesianAxis-DS4gOFSz.js";import"./tags-1ets24TJ.js";import"./Layer-BSz83lEY.js";import"./Label-Dz5CpRWf.js";import"./types-BleA0igh.js";import"./zoomAnimationRegistry-Quynuvzz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DTB3-UvZ.js";import"./step-CU6g2b6k.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CpEyv01l.js";import"./dataEntryStyles-DFqv3yfa.js";import"./ActivePoints-BP66RvmH.js";import"./Dot-tW8yIF8B.js";import"./Symbols-DFJ-zIEU.js";import"./symbol-BmUZlZTm.js";import"./activeStyles-B77PHig1.js";import"./ErrorBarContext-hT3hp6yE.js";import"./SetGraphicalItem-Cl7-hTzy.js";import"./useIsDotOffScreen-CUN1Sm1D.js";import"./ActiveShapeUtils-DuFMB3Ch.js";import"./useEffectiveDataKey-BySj-hrB.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,ue as __namedExportsOrder,xe as default};
