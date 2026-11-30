import{R as t}from"./iframe-CRVzBHIe.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DYV5QE0E.js";import{B as p}from"./BarChart-Y4rDd4k4.js";import{X as l}from"./XAxis-Dqj6BWpc.js";import{Y as h}from"./YAxis-D8BAYk9w.js";import{B as x}from"./Brush-pCcrcF-X.js";import{B as c}from"./Bar-Keo0Z4Q_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Co53MPaT.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BcjMS105.js";import"./index-BlrGY79x.js";import"./index-Do4luDP2.js";import"./RechartsWrapper-dSfXBTip.js";import"./axisSelectors-CjgwW6n_.js";import"./polarAxisSelectors-b45e8n48.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CkB1qrzk.js";import"./index-CwtZ9VWt.js";import"./index-Bdu0HKMr.js";import"./renderedTicksSlice-p328axix.js";import"./index-7KCWF8db.js";import"./fillDefinitions-BK060FQf.js";import"./CartesianChart-Ckv4jqoR.js";import"./chartDataContext-BCoYy4AC.js";import"./CategoricalChart-q8FG1kgl.js";import"./CartesianAxis-DYHaeUos.js";import"./Layer-rlRP3_wE.js";import"./Text-DE-pSbUC.js";import"./ZIndexLayer-ZKIw38Jh.js";import"./Label-Mi0dpLkI.js";import"./types-eRWEAc-i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-CzZb3Rgb.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-7BQeYa5M.js";import"./useAnimationId-BHht8feP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DUvmWm-n.js";import"./tooltipContext-BV2Nuljb.js";import"./ErrorBarContext-CFrU88TG.js";import"./activeStyles-BeiT-ThU.js";import"./SetGraphicalItem-2-IyUkBS.js";import"./getZIndexFromUnknown-BIyepzj7.js";import"./useEffectiveDataKey-DM4THRn0.js";import"./omit-Fk_U1la5.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
