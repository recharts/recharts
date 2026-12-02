import{R as t}from"./iframe-BfzIQHGG.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-GBpCxI1D.js";import{B as p}from"./BarChart-DklUAphb.js";import{X as l}from"./XAxis--zTm5vNr.js";import{Y as h}from"./YAxis-BRq_Or8T.js";import{B as x}from"./Brush-NmO2JVz4.js";import{B as c}from"./Bar-CvGRe6m_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yOaJrwjR.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DY1eJaNR.js";import"./index-BGr50Yd8.js";import"./index-CNjAtr_T.js";import"./RechartsWrapper-B95_nW0E.js";import"./axisSelectors-BGFsVo4l.js";import"./polarAxisSelectors-fjTHClRI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CBLH7H9-.js";import"./index-CfotpF01.js";import"./index-C3rW0vIU.js";import"./renderedTicksSlice-DwhNS_Wp.js";import"./index-Dt7RoKV6.js";import"./fillDefinitions-t1v2mkly.js";import"./CartesianChart-C5GeVw46.js";import"./chartDataContext-C37yUBDb.js";import"./CategoricalChart-Cs6j6uEK.js";import"./CartesianAxis-DWiEgWU7.js";import"./Layer-CVKMKJCN.js";import"./Text-17QF-C_w.js";import"./ZIndexLayer-ZqO_EFEX.js";import"./Label-OfKf3V_n.js";import"./types-DxKs4Dli.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CF4l4UwA.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DdyDxp8L.js";import"./useAnimationId-o4ZF7h-e.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DnmSEhB_.js";import"./tooltipContext-Doyjy6tt.js";import"./ErrorBarContext-DOjV6xsD.js";import"./activeStyles-B2bcr51b.js";import"./SetGraphicalItem-CbC-_YXZ.js";import"./getZIndexFromUnknown-DSVge_zH.js";import"./useEffectiveDataKey-BoHjZXlv.js";import"./useZoomAwareAnimation-B0PGl5cm.js";import"./omit-DjhxpvCW.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
