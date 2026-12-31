import{R as t}from"./iframe-CuNSiuYt.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Cc7xggiV.js";import{B as p}from"./BarChart-C5oGl9dH.js";import{X as l}from"./XAxis-COz_3JiT.js";import{Y as h}from"./YAxis-BZkq0ljo.js";import{B as x}from"./Brush-CZWNmJPo.js";import{B as c}from"./Bar-WeJVPU4w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C9MEJZTJ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-YkPLmGyQ.js";import"./index-DpSgKF8g.js";import"./index-D1uoICac.js";import"./RechartsWrapper-C_ZEtyMR.js";import"./axisSelectors-BqyPZ_B5.js";import"./viewport-uVLi2Now.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C3WnY3HV.js";import"./index-9PdHD_QD.js";import"./renderedTicksSlice-BrukPISm.js";import"./index-0jC2nm-o.js";import"./fillDefinitions-CQ8G3OJb.js";import"./CartesianChart-MPXcqJ1y.js";import"./chartDataContext-ADO8M4Mx.js";import"./CategoricalChart-DSD3K0Mv.js";import"./CartesianAxis-982ujUMh.js";import"./tags-1ets24TJ.js";import"./Layer-AHpcJDok.js";import"./Text-DFWz2ifN.js";import"./ZIndexLayer-KUGrHpSc.js";import"./Label-DC2hEzNi.js";import"./types-D_ggksNf.js";import"./getTicks-DywpXqrP.js";import"./zoomAnimationRegistry-DNBrsMIi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CytFVv5c.js";import"./Rectangle-DE7_fkHa.js";import"./useAnimationId-CMqlFmYP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CTbaohPi.js";import"./tooltipContext-De-ZTvOT.js";import"./ErrorBarContext-B9SAivO4.js";import"./activeRowSelectors-DW820hYM.js";import"./activeStyles-DMv41OrZ.js";import"./SetGraphicalItem-DEFY0Z6Q.js";import"./getZIndexFromUnknown-BrjTbRBt.js";import"./useEffectiveDataKey-CzoCNsW1.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
