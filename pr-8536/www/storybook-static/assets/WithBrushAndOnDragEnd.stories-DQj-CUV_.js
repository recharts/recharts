import{R as t}from"./iframe-ClcNgFTC.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D233-VNj.js";import{B as p}from"./BarChart-Bk8M90-H.js";import{X as l}from"./XAxis-BdgpSgOJ.js";import{Y as h}from"./YAxis-Cb9SiR9o.js";import{B as x}from"./Brush-MDlAv_Hf.js";import{B as c}from"./Bar-CeO0OUlv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CKCRfi8N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-qbKRCG9A.js";import"./index-DvFSo5ex.js";import"./index-BzE-vFwU.js";import"./RechartsWrapper-Bl6Lkyte.js";import"./axisSelectors-zxMaK5W6.js";import"./polarAxisSelectors-BZaznLRW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CBHX-s7o.js";import"./index-CdbA7dA8.js";import"./renderedTicksSlice-CXmbDB1A.js";import"./index-Dg-K2FGP.js";import"./fillDefinitions-BEWpEGBq.js";import"./CartesianChart-N_KtqU3o.js";import"./chartDataContext-B2QIWOHQ.js";import"./CategoricalChart-C2Cb2kLj.js";import"./CartesianAxis-COF5z_t7.js";import"./tags-1ets24TJ.js";import"./Layer-CatI_X8K.js";import"./Text-CDlRKyU_.js";import"./ZIndexLayer-BlhjkUD_.js";import"./Label-CXVJS4Fl.js";import"./types-BVUn1IMf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BVXJ88qW.js";import"./Rectangle-C8R1K0Aw.js";import"./useAnimationId-CFCIrllZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-JkULlDZa.js";import"./tooltipContext-BfnF-n-N.js";import"./ErrorBarContext-DcAeh2Hu.js";import"./activeStyles-BxjK7hs-.js";import"./SetGraphicalItem-ClT7COTO.js";import"./getZIndexFromUnknown-CMXUEYKc.js";import"./useEffectiveDataKey-BnQ73eu9.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
