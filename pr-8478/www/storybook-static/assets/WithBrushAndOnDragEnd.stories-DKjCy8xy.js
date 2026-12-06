import{R as t}from"./iframe-ChkOjVo1.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B5qPy-HU.js";import{B as p}from"./BarChart-DoSQ4u-b.js";import{X as l}from"./XAxis-CnYqOYu4.js";import{Y as h}from"./YAxis-bie8czvr.js";import{B as x}from"./Brush-D29oSXK8.js";import{B as c}from"./Bar-Cjymy5kj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca3O8AjA.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BAIYnOg6.js";import"./index-DPDj6d14.js";import"./index-H0NdMV2N.js";import"./RechartsWrapper-BZvmXymE.js";import"./axisSelectors-CZ-kxmSp.js";import"./polarAxisSelectors-BGlbFgQC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bet9mRpx.js";import"./index-Bqt61pMX.js";import"./index-DnEmlp4P.js";import"./renderedTicksSlice-CtxvbLR8.js";import"./index-CgkFDrKP.js";import"./fillDefinitions-CzowOK6Z.js";import"./CartesianChart-CAa7cVUP.js";import"./chartDataContext-CxJv8uUQ.js";import"./CategoricalChart-B6d7mTJM.js";import"./CartesianAxis-B843MIDA.js";import"./Layer-B8osybbB.js";import"./Text-C9Up6lBM.js";import"./ZIndexLayer-DvDVjHuZ.js";import"./Label-qTcsspJg.js";import"./types-D9-Ld5Gu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BL9EraQi.js";import"./Rectangle-Y05HB1sH.js";import"./useAnimationId-DjPSVErI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-TItXN5zQ.js";import"./tooltipContext-CKtqRDaB.js";import"./ErrorBarContext-DTXVhoWv.js";import"./activeStyles-D0gk6oxA.js";import"./SetGraphicalItem-NA4Iy81E.js";import"./getZIndexFromUnknown-B5kV5gur.js";import"./useEffectiveDataKey-DYBQo0jT.js";import"./useZoomAwareAnimation-CD5qWXpd.js";import"./omit-CJddXqjO.js";import"./isArguments-D_mRQkS-.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
