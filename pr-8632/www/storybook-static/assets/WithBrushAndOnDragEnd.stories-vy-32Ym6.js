import{R as t}from"./iframe-CZyZ8wS_.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BZ7ZFN1r.js";import{B as p}from"./BarChart-DOH97CvH.js";import{X as l}from"./XAxis-D884mzYD.js";import{Y as h}from"./YAxis-dzogw_Yg.js";import{B as x}from"./Brush-BhrWsLSt.js";import{B as c}from"./Bar-BS3e7uEc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BB8o3ad9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CnmxjWJn.js";import"./index-CQlVf-sf.js";import"./index-DFKakMJO.js";import"./RechartsWrapper-Bn9QTvVu.js";import"./axisSelectors-cf5IMLqy.js";import"./polarAxisSelectors-_zBnptol.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BUeMGgY9.js";import"./index-CZz26Es_.js";import"./renderedTicksSlice-Bm6dR8G8.js";import"./index-BDv1Z9K1.js";import"./fillDefinitions-C5it9Ow4.js";import"./CartesianChart-CAKMIq4G.js";import"./chartDataContext-DkSBIlVR.js";import"./CategoricalChart-BeppuVs7.js";import"./CartesianAxis-CU0a9-k6.js";import"./tags-1ets24TJ.js";import"./Layer-D-7INz5M.js";import"./Text-ni5_IXoL.js";import"./ZIndexLayer-6qNU_XYv.js";import"./Label-BaVxptQl.js";import"./types-BpRVUJRP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles--j-KaJBe.js";import"./Rectangle-BhLcpfkQ.js";import"./useAnimationId-Wv5vnsnN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CjEskD6h.js";import"./tooltipContext-IYEsCMef.js";import"./ErrorBarContext-CF6fsgIZ.js";import"./activeStyles-6VfbEI8m.js";import"./SetGraphicalItem-yRtGXzr3.js";import"./getZIndexFromUnknown-2aD0G9G6.js";import"./useEffectiveDataKey-C3w0DE_Q.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
