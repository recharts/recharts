import{R as t}from"./iframe-DfjJYGTg.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CQfMCuhH.js";import{B as p}from"./BarChart-NlQbmDY2.js";import{X as l}from"./XAxis-BMPNbOzF.js";import{Y as h}from"./YAxis-Biav-Mvg.js";import{B as x}from"./Brush-BfVEcqKs.js";import{B as c}from"./Bar-DiouxIS9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DjQa5-w1.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dja2qD2Z.js";import"./index-DLiVfZ2W.js";import"./index-BxvR_YGV.js";import"./RechartsWrapper-C7dktUaY.js";import"./axisSelectors-DCRV_GaE.js";import"./polarAxisSelectors-_7AGvaHa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CxCxHG5r.js";import"./index-DiR3BzbP.js";import"./index-Bkh14Vbm.js";import"./renderedTicksSlice-D_HV0mkP.js";import"./index-Cx4rkML3.js";import"./fillDefinitions-0UAh8ZQW.js";import"./CartesianChart-Bil_lTjC.js";import"./chartDataContext-BO9a12oX.js";import"./CategoricalChart-C64VISuP.js";import"./CartesianAxis-BtcnveBE.js";import"./Layer-S1buH47x.js";import"./Text-Do_eUkW_.js";import"./ZIndexLayer-Dk3-x2Da.js";import"./Label-D6kZGfa2.js";import"./types-BfWLb-1E.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CPJmlH2W.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BMG0z877.js";import"./useAnimationId-CjdXgNhN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CuLsyNRh.js";import"./tooltipContext-DHQu5P6w.js";import"./ErrorBarContext-BYPKjOnh.js";import"./activeStyles-DLg0t3p_.js";import"./SetGraphicalItem-DtvPyFE2.js";import"./getZIndexFromUnknown-BzOGEeNU.js";import"./useEffectiveDataKey-r_8cXpYw.js";import"./useZoomAwareAnimation-DS4iTHme.js";import"./omit-BOmcUpw7.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
