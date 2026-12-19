import{R as t}from"./iframe-Dny54qar.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CKwOp7a8.js";import{B as p}from"./BarChart-c96qIMkm.js";import{X as l}from"./XAxis-otBuYWEA.js";import{Y as h}from"./YAxis-DBbnAFfr.js";import{B as x}from"./Brush-C5Fcm0ZL.js";import{B as c}from"./Bar-PPlY9M6h.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CBIwPB2i.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DYYITQ74.js";import"./index-CQeBt0Qp.js";import"./index-BeudN6lf.js";import"./RechartsWrapper-C8nIHdEM.js";import"./axisSelectors-BEjWoCu7.js";import"./polarAxisSelectors-CZgRit3B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BAI5l1bp.js";import"./index-m4-HPrGi.js";import"./renderedTicksSlice-4TccMNMi.js";import"./index-B_FhtDwT.js";import"./fillDefinitions-DHVBlL3e.js";import"./CartesianChart-ByHwD3Yy.js";import"./chartDataContext-BKiowa_y.js";import"./CategoricalChart-DPejQ982.js";import"./CartesianAxis-DdLfRC_i.js";import"./tags-1ets24TJ.js";import"./Layer-D1PxC9tQ.js";import"./Text-C-prtLPF.js";import"./ZIndexLayer-DIj6FLvO.js";import"./Label-BT3IJ1HC.js";import"./types-DdLpoW3_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CuqdZv5D.js";import"./Rectangle-DwW3bVEa.js";import"./useAnimationId-Dl_ucOQh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-1ceXnKHR.js";import"./tooltipContext-B5YgfITg.js";import"./ErrorBarContext-Dgb4jvTl.js";import"./activeStyles-A5B8H3Fj.js";import"./SetGraphicalItem-Dm5ey-2x.js";import"./getZIndexFromUnknown-GretH-7z.js";import"./useEffectiveDataKey-B9ThkuSK.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
