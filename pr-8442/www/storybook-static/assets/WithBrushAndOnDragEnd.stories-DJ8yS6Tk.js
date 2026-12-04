import{R as t}from"./iframe-0HjqKS0h.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BQ_O_RFp.js";import{B as p}from"./BarChart-zAuBtRWu.js";import{X as l}from"./XAxis-BQ7FkAZq.js";import{Y as h}from"./YAxis-DtBtO1iP.js";import{B as x}from"./Brush-BYdDfzlk.js";import{B as c}from"./Bar-DrnSJRod.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JXHKzV3B.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-VxZ48yk8.js";import"./index-DzF81kah.js";import"./index-4sGUrK4U.js";import"./RechartsWrapper-CzPgv8Af.js";import"./axisSelectors-BQDi_nlt.js";import"./polarAxisSelectors-BJakT1U2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BxfhH3Mf.js";import"./index--l-DTrnD.js";import"./index-BOTxGnpf.js";import"./renderedTicksSlice-CuiZab8b.js";import"./index-CPKGKlXX.js";import"./fillDefinitions-CNopHVpq.js";import"./CartesianChart-BCdBlz16.js";import"./chartDataContext-BdttoquR.js";import"./CategoricalChart-D-pVtzT6.js";import"./CartesianAxis-DiOXKMNG.js";import"./Layer-DlCWLBL8.js";import"./Text-ZGCOILcP.js";import"./ZIndexLayer-zhe-uwUK.js";import"./Label-DJa2TODg.js";import"./types-BrIIi7bn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-B-GBRQrf.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-14cTNLgv.js";import"./useAnimationId-CF__9mLW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DNOOZcRR.js";import"./tooltipContext-DvspMOUG.js";import"./ErrorBarContext-Chwmbz4I.js";import"./activeStyles-Cwl1MzXv.js";import"./SetGraphicalItem-BpSORNfa.js";import"./getZIndexFromUnknown-Catb3jEg.js";import"./useEffectiveDataKey-Ctim1ENV.js";import"./useZoomAwareAnimation-RqSGrh4F.js";import"./omit-Cv0SuSKx.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
