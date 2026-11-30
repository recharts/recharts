import{r as f,R as e}from"./iframe-GYZAJCjy.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-EuzV_tlu.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DDeEH65x.js";import{C as k}from"./ComposedChart-Dzgk0B42.js";import{X as K}from"./XAxis-BOeaPG5t.js";import{L as v}from"./Legend-DXWGU_0e.js";import{B as a}from"./Bar-CbPrJwgl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Da3htUaD.js";import"./get-CjriyByo.js";import"./Label-BAOm-EDk.js";import"./Text-B2wC1jWO.js";import"./ZIndexLayer-wLN2oukr.js";import"./index-DcFHrK4-.js";import"./index-B5d7QCZw.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DCuEXnVn.js";import"./redux-toolkit.esm-CaqhMuK-.js";import"./axisSelectors-CjIMkMgf.js";import"./diverging-DzZrch9d.js";import"./CartesianAxis-nKuXAsUs.js";import"./Layer-CsDDUWYp.js";import"./types-YCGbzonA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D2Ai9ffz.js";import"./index-z_xvl1ou.js";import"./index-BaTDhg2E.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-D6F-pKT3.js";import"./index-DMqPkb5S.js";import"./fillDefinitions-DwyPz51y.js";import"./CartesianChart-DEqAeNQg.js";import"./chartDataContext-Do1ABkEB.js";import"./CategoricalChart-C-IKlHWP.js";import"./Symbols-vDOtDcIa.js";import"./symbol-DvcWT2rS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bwax-elH.js";import"./uniqBy-8elFJYRH.js";import"./iteratee-BQa7-7xu.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-CsZidin6.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-OOExaagw.js";import"./useAnimationId-qa-11czf.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-fJ-BFUfC.js";import"./tooltipContext-DBcU0rfl.js";import"./ErrorBarContext-xjGj-KaR.js";import"./activeStyles-33gwe_Z5.js";import"./SetGraphicalItem-BPI2-Sl3.js";import"./getZIndexFromUnknown-CXwBNrFh.js";import"./useEffectiveDataKey-C0aDgsIF.js";import"./omit-D1Uca3AC.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
