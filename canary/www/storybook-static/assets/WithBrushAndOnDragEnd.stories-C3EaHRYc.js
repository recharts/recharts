import{R as t}from"./iframe-CZ5xiJ6q.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C3eGtfxx.js";import{B as p}from"./BarChart-DlgSRYrR.js";import{X as l}from"./XAxis-CSOyFWhw.js";import{Y as h}from"./YAxis-BVhHZ0ij.js";import{B as x}from"./Brush-CydB9kqH.js";import{B as c}from"./Bar-CO1CD_wN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BLnI4okZ.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-BHFXMNUl.js";import"./index-DIFZssaW.js";import"./index-DU5DqQLf.js";import"./RechartsWrapper-CKtuQdxz.js";import"./axisSelectors-j_EVqmfd.js";import"./polarAxisSelectors-BpGi8N47.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DPNDjl_2.js";import"./index-CDdbeiXF.js";import"./renderedTicksSlice-Dqv5FLuD.js";import"./index-BUAGe03l.js";import"./fillDefinitions-DZsTLDIW.js";import"./CartesianChart-D2s_iE6p.js";import"./chartDataContext-o41BzgSr.js";import"./CategoricalChart--0jE4Mck.js";import"./CartesianAxis-Coqd12AB.js";import"./Layer-BxU8y9n8.js";import"./Text-Dj56mS2F.js";import"./ZIndexLayer-BDETzVAN.js";import"./Label-CPys_uBI.js";import"./types-RlU8NY48.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./dataEntryStyles-BOmhksy-.js";import"./Rectangle-CL4ofZH0.js";import"./useAnimationId-_8_cCcUM.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CA9-QFn5.js";import"./tooltipContext-C6q6drr1.js";import"./ErrorBarContext-C4TJBWQ1.js";import"./activeStyles-DHSbA_rm.js";import"./SetGraphicalItem-CsraHITA.js";import"./getZIndexFromUnknown-BncPVzgh.js";import"./useEffectiveDataKey-DF3aCD_X.js";import"./omit-CqfrXqCu.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
