import{R as t}from"./iframe-cfXf34DH.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B2K6Az4H.js";import{B as p}from"./BarChart-DZmmKPfy.js";import{X as l}from"./XAxis-yQNuzLC_.js";import{Y as h}from"./YAxis-CTLk6JV3.js";import{B as x}from"./Brush-D7hdi8rK.js";import{B as c}from"./Bar-gbqPvihP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CmNN-JDB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B5MMgn46.js";import"./index-Cet5XJi0.js";import"./index-DJWpyWfD.js";import"./RechartsWrapper-CgsKdOqN.js";import"./axisSelectors-DwTGNerh.js";import"./polarAxisSelectors-Ij2nHsLp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-4eRiPiZm.js";import"./index-CnUGVncs.js";import"./index-BtdtwX8E.js";import"./renderedTicksSlice-xLWAMBBT.js";import"./index-cHOTRa71.js";import"./fillDefinitions-CzSjeYJU.js";import"./CartesianChart-CoPowIr0.js";import"./chartDataContext-CRhsaI1Q.js";import"./CategoricalChart-B7JtOdWb.js";import"./CartesianAxis-BPjNG-PL.js";import"./Layer-W8iqyjF8.js";import"./Text-C-r00mcG.js";import"./ZIndexLayer-D6DtRyp7.js";import"./Label-D3XCo9Qu.js";import"./types-BevJxTxm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-B0XxBCef.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-PqjcKZxR.js";import"./useAnimationId-CX5rWjHS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-xzQkNYpt.js";import"./tooltipContext-fD27sUO-.js";import"./ErrorBarContext-C7Fny18E.js";import"./activeStyles-79tXKRH6.js";import"./SetGraphicalItem-Dv8AzFS7.js";import"./getZIndexFromUnknown-C-Q1qkQ4.js";import"./useEffectiveDataKey-BOH1ZbzN.js";import"./useZoomAwareAnimation-c4lzS-p7.js";import"./omit-D9v_i3Jt.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
