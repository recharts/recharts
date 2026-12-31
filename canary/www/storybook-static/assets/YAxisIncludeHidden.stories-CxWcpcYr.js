import{r as f,R as e}from"./iframe-BvLUXgKZ.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-wmgJVbzZ.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CqlmacNm.js";import{C as k}from"./ComposedChart-D-gz6kVM.js";import{X as K}from"./XAxis-D3SE_fx9.js";import{L as v}from"./Legend-rg54tRJd.js";import{B as a}from"./Bar-CcsDjbWe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-no6nVUZA.js";import"./get-DkFe6FfX.js";import"./Label-D1jbloXc.js";import"./Text-D3ty6elK.js";import"./ZIndexLayer-CcgcfUah.js";import"./index-Ch75ml2R.js";import"./index-Dp5_V057.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DdMX9sNQ.js";import"./redux-toolkit.esm-Bafknuc0.js";import"./zoomAnimationRegistry-BT91Wzqi.js";import"./renderedTicksSlice-Cx0aVDXr.js";import"./index-0w28Ldah.js";import"./index-DS8M_OC2.js";import"./axisSelectors-DpfXO36q.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Dmdbnas0.js";import"./tags-1ets24TJ.js";import"./Layer-JIyfL-BB.js";import"./types-BXVpiWZ_.js";import"./getTicks-BU1Fo3lx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DNDwea1v.js";import"./index-CHTibdx5.js";import"./fillDefinitions-CjX3-cc0.js";import"./CartesianChart-Dqq-xfqH.js";import"./chartDataContext-b1jcT_QD.js";import"./CategoricalChart-yaOHLe8E.js";import"./Symbols-Dbd8mLMO.js";import"./symbol-Bdrsxll3.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D-AKvGw4.js";import"./Rectangle-BjZB8sVC.js";import"./useAnimationId-CDKGFLbS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CuddOF3Q.js";import"./tooltipContext-C5vlwRLP.js";import"./ErrorBarContext-CG0WuBoW.js";import"./activeRowSelectors-B_4a6lHO.js";import"./activeStyles-CQzlekkc.js";import"./SetGraphicalItem-bjnkb8xr.js";import"./getZIndexFromUnknown-BYg27d_3.js";import"./useEffectiveDataKey-D7IhkBQB.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
