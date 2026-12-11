import{r as f,R as e}from"./iframe-uwDW6NoI.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-C6rNEHkp.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DoAMPkgv.js";import{C as k}from"./ComposedChart-nEJLS21v.js";import{X as K}from"./XAxis-nnzbLD9S.js";import{L as v}from"./Legend-DXcliJBs.js";import{B as a}from"./Bar-CARlVq8i.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ulGqHn6N.js";import"./get-DkFe6FfX.js";import"./Label-BB6Z9AnJ.js";import"./Text-D8iqXnIf.js";import"./ZIndexLayer-C3saCtSp.js";import"./index-No_Qmxcw.js";import"./index-BW1VW1HC.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cc5TwOFZ.js";import"./redux-toolkit.esm-k-1BBv53.js";import"./axisSelectors-CU7xrWSf.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CvEFoCYh.js";import"./tags-1ets24TJ.js";import"./Layer-BjEcGSh2.js";import"./types-BN6Q_LNh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bygg8jKB.js";import"./index-BYiNC_lx.js";import"./index-BR6sEV9u.js";import"./RechartsWrapper-BbgbFK98.js";import"./index-vM6wvTgt.js";import"./fillDefinitions-Bp1tktpD.js";import"./CartesianChart-CDpKUAYw.js";import"./chartDataContext-BJavY9tC.js";import"./CategoricalChart-BiIeYl5a.js";import"./Symbols-mVWgwi2D.js";import"./symbol-CE_Ir_IW.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-tXAuLrNF.js";import"./Rectangle-BHne0auA.js";import"./useAnimationId-CRu7IZLI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CsgE729s.js";import"./tooltipContext-kfj9Pity.js";import"./ErrorBarContext-BtS8vzkd.js";import"./activeStyles-DYE_jiaq.js";import"./SetGraphicalItem-LUugLiDy.js";import"./getZIndexFromUnknown-BOvNrJY0.js";import"./useEffectiveDataKey-ClOkgdKX.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
