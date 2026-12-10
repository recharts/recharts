import{r as f,R as e}from"./iframe-CIMp-HkY.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-aRd3xXhL.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DISLQLAT.js";import{C as k}from"./ComposedChart-BQgT8hNi.js";import{X as K}from"./XAxis-CUO0oaUe.js";import{L as v}from"./Legend-DQErxDCh.js";import{B as a}from"./Bar-C1s-ziZX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cpm5A8Sb.js";import"./get-DkFe6FfX.js";import"./Label-DpDWA95M.js";import"./Text-BDjBHG4o.js";import"./ZIndexLayer-5rt-DVi2.js";import"./index-DpdqKBfb.js";import"./index-CJ-ZEkC-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BNpkcZiG.js";import"./redux-toolkit.esm-DVOp4FvO.js";import"./axisSelectors-DjBr709o.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CchmnNnQ.js";import"./tags-1ets24TJ.js";import"./Layer-DeG15ZTs.js";import"./types-C1JrZNsU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BphhEPPG.js";import"./index-D6CngCdM.js";import"./index-C0IyieNe.js";import"./RechartsWrapper-C-giC2GA.js";import"./index-BHKxwkSS.js";import"./fillDefinitions-DORMw-eX.js";import"./CartesianChart-DqNMRKDi.js";import"./chartDataContext-D1_G-USB.js";import"./CategoricalChart-DPVj83AT.js";import"./Symbols-D63v5HWL.js";import"./symbol-CM6Ymgnb.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BPNoRycV.js";import"./Rectangle-Dk7nBQom.js";import"./useAnimationId-BfDw3FAi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CNJGne9Z.js";import"./tooltipContext-DiEhFjn0.js";import"./ErrorBarContext-U9MIu6FQ.js";import"./activeStyles-D58RloD1.js";import"./SetGraphicalItem-D9Z8e6Mf.js";import"./getZIndexFromUnknown-BcLtrY0o.js";import"./useEffectiveDataKey-FOpjEjCM.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
