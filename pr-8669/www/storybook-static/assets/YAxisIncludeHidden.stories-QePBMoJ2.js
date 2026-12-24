import{r as f,R as e}from"./iframe-Dtz36kF9.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Bd7oftid.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C95KQRU9.js";import{C as k}from"./ComposedChart-Burfiz0m.js";import{X as K}from"./XAxis-B-xvXGUK.js";import{L as v}from"./Legend-DsGrSS20.js";import{B as a}from"./Bar-Szoya1uc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cucm-EkH.js";import"./get-DkFe6FfX.js";import"./Label-D07Ib0Ee.js";import"./Text-Dq0qmzea.js";import"./ZIndexLayer-C3b1odwG.js";import"./index-DxzK5kKc.js";import"./index-CGMuCvrm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DtRZKdV4.js";import"./redux-toolkit.esm-DbcOLvSI.js";import"./axisSelectors-C2UrAbNp.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CRok0_r_.js";import"./tags-1ets24TJ.js";import"./Layer-Bl7Z3srU.js";import"./types-CoLVgk8-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C4kerW9b.js";import"./index-CgLK5BIJ.js";import"./index-CYFAlnbt.js";import"./RechartsWrapper-C7riDdME.js";import"./index-B7qSlXhu.js";import"./fillDefinitions-Br0PgZNB.js";import"./CartesianChart-BsVR-XR0.js";import"./chartDataContext-EcUnH2md.js";import"./CategoricalChart-DQhNKaaE.js";import"./Symbols-CGzzXLe-.js";import"./symbol-BG_ARKpA.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CqDuDljr.js";import"./Rectangle-DWC32nDm.js";import"./useAnimationId-D_fR_hfZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dq4PvioY.js";import"./tooltipContext-WrvhojDe.js";import"./ErrorBarContext-BHgvkLEH.js";import"./activeStyles-CNK976MB.js";import"./SetGraphicalItem-Clx_uoaH.js";import"./getZIndexFromUnknown-CKqHP_jl.js";import"./useEffectiveDataKey-gPqQk3nn.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
