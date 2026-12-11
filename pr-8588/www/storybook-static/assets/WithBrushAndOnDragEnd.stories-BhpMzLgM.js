import{R as t}from"./iframe-BruR2BgF.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CA0LK5r9.js";import{B as p}from"./BarChart-Brr06Ctm.js";import{X as l}from"./XAxis-CRUoSPej.js";import{Y as h}from"./YAxis-t7Ww8OTd.js";import{B as x}from"./Brush-CDgcCJsG.js";import{B as c}from"./Bar-DTHWY0wq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BGosBEfX.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVAGts0s.js";import"./index-Ce_PpaE8.js";import"./index-DePYXkMI.js";import"./RechartsWrapper-B_RWZrDZ.js";import"./axisSelectors-DMdyIrfX.js";import"./polarAxisSelectors-CoYJaVSJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CX1CxPEL.js";import"./index-BFx3_oUP.js";import"./renderedTicksSlice-B7ZYm1TE.js";import"./index-BlQmulsN.js";import"./fillDefinitions-DlUTN5c2.js";import"./CartesianChart-DJHvKHNH.js";import"./chartDataContext-BK_q-vYN.js";import"./CategoricalChart-DohTEfAs.js";import"./CartesianAxis-Bt7RD8NX.js";import"./tags-1ets24TJ.js";import"./Layer-b0mqLnmf.js";import"./Text-D7WJ7Kp4.js";import"./ZIndexLayer-CaMqKB78.js";import"./Label-BK7bFza8.js";import"./types-Dmepnu-W.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C9Y2gEcv.js";import"./Rectangle-Z4MdDYFZ.js";import"./useAnimationId-yakYE91a.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Du7CRunc.js";import"./tooltipContext-Dwjfhd8T.js";import"./ErrorBarContext-CTTr5Lzm.js";import"./activeStyles-BjtuPLPI.js";import"./SetGraphicalItem-_Odk-GXd.js";import"./getZIndexFromUnknown-CMeS8PiV.js";import"./useEffectiveDataKey-CZ_ZhXpt.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
