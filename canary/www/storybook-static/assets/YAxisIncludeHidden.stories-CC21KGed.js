import{r as f,R as e}from"./iframe-BfRGPKLQ.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-C7vXWeFp.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bu-NM4GC.js";import{C as k}from"./ComposedChart-RDb-Hb1F.js";import{X as K}from"./XAxis-TuDhkEOP.js";import{L as v}from"./Legend-DlgxLZmQ.js";import{B as a}from"./Bar-BxInEB9a.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C_Lgy1ay.js";import"./get-DkFe6FfX.js";import"./Label-C8AXV86s.js";import"./Text-BHdSde-d.js";import"./ZIndexLayer-CRyqotxg.js";import"./index-CFllRAwO.js";import"./index-B9s4mQUi.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-2fOOKqPt.js";import"./redux-toolkit.esm-CEzmXQei.js";import"./zoomAnimationRegistry-BRqCAX8H.js";import"./renderedTicksSlice-CNB3-SbT.js";import"./index-DSQj_q8-.js";import"./index-DlYgn_1-.js";import"./axisSelectors-Bsx-xvtO.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-AdejfTf9.js";import"./tags-1ets24TJ.js";import"./Layer-Bz2xmqrs.js";import"./types-DyXSNauQ.js";import"./getTicks-BwWk7RBL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BqMTOqeH.js";import"./index-CWVZVKct.js";import"./fillDefinitions-Bmb-EJ1V.js";import"./CartesianChart-CjUVrEYX.js";import"./chartDataContext-CBqoVFju.js";import"./CategoricalChart-DQONQlFO.js";import"./Symbols-7X4rGx3n.js";import"./symbol-Ryv2FHI8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DQgJ28as.js";import"./Rectangle-D-DRlKka.js";import"./useAnimationId-CtIpsBFP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D08k6JDk.js";import"./tooltipContext-2bN7Sfd9.js";import"./ErrorBarContext-thBd6akJ.js";import"./activeRowSelectors-Ct_l6xDz.js";import"./activeStyles-BihZL2yT.js";import"./SetGraphicalItem-kgAWV5vp.js";import"./getZIndexFromUnknown-Bu66-Sfj.js";import"./useEffectiveDataKey-B4YVjAgl.js";import"./combineBarPosition-DlXFKurK.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
