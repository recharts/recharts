import{R as t}from"./iframe-DVHNH_9t.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DjKaxuLr.js";import{B as p}from"./BarChart-B221jCpN.js";import{X as l}from"./XAxis-CuKxdN_P.js";import{Y as h}from"./YAxis-CZB6yBTj.js";import{B as x}from"./Brush-BRnJf70O.js";import{B as c}from"./Bar-vlFSJJ1V.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CArz_tjw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dal9RDNK.js";import"./index-DttaZbKy.js";import"./index-ourwjRFB.js";import"./RechartsWrapper-D5afEVSc.js";import"./axisSelectors-O8bzzVMi.js";import"./viewport-BUUV-fzw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CNMSNhvD.js";import"./index-BXYvuTJ-.js";import"./renderedTicksSlice-B75rcGpx.js";import"./index-BwessGsk.js";import"./fillDefinitions-DLjZ4D9_.js";import"./CartesianChart-CxSvN8VV.js";import"./chartDataContext-BkGaf-TV.js";import"./CategoricalChart-CJpY9W2a.js";import"./CartesianAxis-CeQDHZRt.js";import"./tags-1ets24TJ.js";import"./Layer-lp1fsi48.js";import"./Text-57LUGmIy.js";import"./ZIndexLayer-BCa_z_yn.js";import"./Label-CBF_DNlt.js";import"./types-BJLW_rzL.js";import"./getTicks-CrM5znhP.js";import"./zoomAnimationRegistry-q9ChwoZM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-ByKbie5J.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BosyEFUi.js";import"./Rectangle-CV6ALixS.js";import"./useAnimationId-BKXvFxxC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CcPiBZik.js";import"./tooltipContext-DV69Mrm5.js";import"./ErrorBarContext-K_axYbiL.js";import"./activeRowSelectors-DKMqVXx6.js";import"./activeStyles-B0QJjdw1.js";import"./SetGraphicalItem-TVWNw0dQ.js";import"./useEffectiveDataKey-DKysoTwp.js";import"./combineBarPosition-Bs4xkZEm.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ct as __namedExportsOrder,xt as default};
