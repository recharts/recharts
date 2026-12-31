import{r as f,R as e}from"./iframe-Dw8bzkSQ.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-cFeiFEv1.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DrjTJiM9.js";import{C as k}from"./ComposedChart-DIj5YIML.js";import{X as K}from"./XAxis-DAILV4nG.js";import{L as v}from"./Legend-fIqTEQ9M.js";import{B as a}from"./Bar-DKfJOMBt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DMXPRck4.js";import"./get-DkFe6FfX.js";import"./Label-Bv59mBZH.js";import"./Text-BD7rD0LV.js";import"./ZIndexLayer-Bc5IEwAB.js";import"./index-BXVUeLCq.js";import"./index-uuIs1xZ4.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-rLv-xDZ0.js";import"./redux-toolkit.esm-Dd-zKfUs.js";import"./zoomAnimationRegistry-CG3cc9yK.js";import"./renderedTicksSlice-DQKdu_17.js";import"./index-YHS7---P.js";import"./index-DXokI6Tq.js";import"./axisSelectors-KCwYuGJx.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Bd_bIwps.js";import"./tags-1ets24TJ.js";import"./Layer-wpvEyzub.js";import"./types-BWaKHFg9.js";import"./getTicks-fDcik3lS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-diq01je9.js";import"./index-CgkXX_8I.js";import"./fillDefinitions-DR4C8lcF.js";import"./CartesianChart-DDJiaTaH.js";import"./chartDataContext-CW-sKWzs.js";import"./CategoricalChart-Dy915mOt.js";import"./Symbols-Db6bYi68.js";import"./symbol-0gFicM1g.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BXFQXUYy.js";import"./Rectangle-TLEHolbl.js";import"./useAnimationId-BmgJ-n0X.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D02Sh-hE.js";import"./tooltipContext-DMsldXkb.js";import"./ErrorBarContext-Dn90pPJp.js";import"./activeRowSelectors-B9JQZ2tZ.js";import"./activeStyles-CMN4GWaI.js";import"./SetGraphicalItem-KhHlDeRn.js";import"./getZIndexFromUnknown-1bzOs9Oe.js";import"./useEffectiveDataKey-e1WTRTge.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
