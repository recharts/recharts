import{R as t}from"./iframe-Dj_jyNx9.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BweGKyOq.js";import{B as p}from"./BarChart-pOnCYf6U.js";import{X as l}from"./XAxis-B7D7geMR.js";import{Y as h}from"./YAxis-5AX3__xU.js";import{B as x}from"./Brush-BPoRyAkr.js";import{B as c}from"./Bar-uglwtMb_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-NorcM_GI.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BXB3QDcS.js";import"./index-BBhTvt05.js";import"./index-Bidi0iQG.js";import"./RechartsWrapper-D-0V28Kd.js";import"./axisSelectors-CQ2jeVxW.js";import"./polarAxisSelectors-iA3nfkjA.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B3wD0meM.js";import"./index-XDyR4fYS.js";import"./index-BHWWOqam.js";import"./renderedTicksSlice-38i3FiGS.js";import"./index-ILBBlly6.js";import"./fillDefinitions-DjC1gCEn.js";import"./CartesianChart-Bl1ubf3R.js";import"./chartDataContext-lvssOc74.js";import"./CategoricalChart-D5xZKRjA.js";import"./CartesianAxis-Bb3Y-RiS.js";import"./Layer-0zn_caeS.js";import"./Text-C6uNocyP.js";import"./ZIndexLayer-CBArRGuY.js";import"./Label-Ch_p7Wue.js";import"./types-Bs21hPlZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-B7bAlb4j.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dt2mGkGx.js";import"./useAnimationId-Cj56bE-D.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-w3zl02UW.js";import"./tooltipContext-C_zMm1JW.js";import"./ErrorBarContext-C3q5QobQ.js";import"./activeStyles-DKAjBg0h.js";import"./SetGraphicalItem-Bc-2e3rW.js";import"./getZIndexFromUnknown-CRLWfm_E.js";import"./useEffectiveDataKey-Bpited_n.js";import"./useZoomAwareAnimation-Dz8G3Bk5.js";import"./omit-C9kWwIPn.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
