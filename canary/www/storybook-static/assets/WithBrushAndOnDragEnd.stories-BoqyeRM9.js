import{R as t}from"./iframe-C3LuKeu5.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D7YuBunP.js";import{B as p}from"./BarChart-CIcbQ95-.js";import{X as l}from"./XAxis-CKLOuVhx.js";import{Y as h}from"./YAxis-UIEfUfxB.js";import{B as x}from"./Brush--d0mUNOU.js";import{B as c}from"./Bar-BLCX39vr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CfRyrFc8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BT5Z6NBc.js";import"./index-Bj_4e7Ax.js";import"./index-CH1bz6K6.js";import"./RechartsWrapper-C4uL4WvF.js";import"./axisSelectors-DEuqjOVq.js";import"./viewport-DjiaIk91.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DpLxRa2P.js";import"./index-CL8_z5f6.js";import"./renderedTicksSlice-JhGRarrV.js";import"./index-DBqY3nX0.js";import"./fillDefinitions-CoKSLc8k.js";import"./CartesianChart-Cz2rX60h.js";import"./chartDataContext-4oI2m_f2.js";import"./CategoricalChart-BbQv1lDW.js";import"./CartesianAxis-Bo135qYD.js";import"./tags-1ets24TJ.js";import"./Layer-BEbWYaFf.js";import"./Text-DMS1A51B.js";import"./ZIndexLayer-DjjWLIvu.js";import"./Label-Hn7FHlXG.js";import"./types-CcRZO7Hy.js";import"./getTicks-WnKlnDsB.js";import"./zoomAnimationRegistry-BKBVsERT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-GKMWCIWl.js";import"./Rectangle-l2HhqZLJ.js";import"./useAnimationId-BJfcpnqf.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BAZlOz39.js";import"./tooltipContext-iLDYRLEn.js";import"./ErrorBarContext-Czy3e7eb.js";import"./activeRowSelectors-VT4mA_0Z.js";import"./activeStyles-DCW8jfR5.js";import"./SetGraphicalItem-CwqrU6vt.js";import"./getZIndexFromUnknown-M5X7GXY6.js";import"./useEffectiveDataKey-D03zpfMB.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
