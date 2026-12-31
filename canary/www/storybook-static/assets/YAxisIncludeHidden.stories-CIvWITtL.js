import{r as f,R as e}from"./iframe-Bow5URDp.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Bg7UY89T.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-4LtEBL3G.js";import{C as k}from"./ComposedChart-Bx_7FYy5.js";import{X as K}from"./XAxis-p52gaetf.js";import{L as v}from"./Legend-COxxFSqO.js";import{B as a}from"./Bar-BCaCBk9n.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Opb9jdW2.js";import"./get-DkFe6FfX.js";import"./Label-iWtLBzh8.js";import"./Text-CQXbbK7g.js";import"./ZIndexLayer-B__Yo06c.js";import"./index-CBRkud_o.js";import"./index-BXc8X2xP.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-G0s3x76o.js";import"./redux-toolkit.esm-AYy3LSko.js";import"./zoomAnimationRegistry-DNVT_S_f.js";import"./renderedTicksSlice-DxGJelBB.js";import"./index-xLH10JPE.js";import"./index-DrTZG2Lp.js";import"./axisSelectors-GhFqvxCH.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-COgq7PRg.js";import"./tags-1ets24TJ.js";import"./Layer-b_A2lUDj.js";import"./types-B-zyuK0O.js";import"./getTicks-BTRSiWZT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CxTpru01.js";import"./index-BTD9yWSb.js";import"./fillDefinitions-aX1GEwqr.js";import"./CartesianChart-FdqIztZG.js";import"./chartDataContext-kdnKOsIq.js";import"./CategoricalChart-gsKXuRHX.js";import"./Symbols-D5fAjuXq.js";import"./symbol-CVD5Na8X.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DkRB6ob1.js";import"./Rectangle-xkXJdxO3.js";import"./useAnimationId-CiHz7TpG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C9DHHh8u.js";import"./tooltipContext-DOCRICWG.js";import"./ErrorBarContext-CTxNIblY.js";import"./activeRowSelectors-DM0fTjGM.js";import"./activeStyles-CL6yLh77.js";import"./SetGraphicalItem-Dko9zOoL.js";import"./getZIndexFromUnknown-DtCeKhji.js";import"./useEffectiveDataKey-CMTcyPXo.js";import"./combineBarPosition-BRkXr8KL.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
