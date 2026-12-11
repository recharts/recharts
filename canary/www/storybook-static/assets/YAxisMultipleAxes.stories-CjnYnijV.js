import{R as t}from"./iframe-ZTG7ap6n.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CJGq3p4M.js";import{R as l}from"./zIndexSlice-BssF6Gob.js";import{C as x}from"./ComposedChart-qjHcsaec.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-D2HCdp0k.js";import{L as a}from"./Line-BcRxdV7-.js";import{X as c}from"./XAxis-B4AFT88x.js";import{T as g}from"./Tooltip-BmSJkNdf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JYWrMGEv.js";import"./get-DkFe6FfX.js";import"./Label-CB9Rl9MT.js";import"./Text-CG0LXfsh.js";import"./ZIndexLayer-DGzcFmx5.js";import"./index-DLufCLUO.js";import"./index-CEAUz9EW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BYGASpwF.js";import"./redux-toolkit.esm-RZJtF3TN.js";import"./axisSelectors-BN_YjZJc.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DOYTs9_U.js";import"./tags-1ets24TJ.js";import"./Layer-hwCODUu4.js";import"./types-TnVxg3ou.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CTmc1A8J.js";import"./index-BA6iOq-6.js";import"./index-CdzbMHYg.js";import"./RechartsWrapper-CCyE-Kce.js";import"./index-CK8RYgqQ.js";import"./fillDefinitions-hRAMu3Kw.js";import"./CartesianChart-vv4_9jbw.js";import"./chartDataContext-DQr541se.js";import"./CategoricalChart-CVjMb7Bk.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B80Jugb1.js";import"./Rectangle-BIefUUgC.js";import"./useAnimationId-CdBnyWtP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DZMg2xLd.js";import"./tooltipContext-DbL8mrGd.js";import"./ErrorBarContext-CAPKajp4.js";import"./activeStyles-CPT5cIRD.js";import"./SetGraphicalItem-CBkNWGyy.js";import"./getZIndexFromUnknown-BDvPH2tP.js";import"./useEffectiveDataKey-CHp3vEbs.js";import"./getRadiusAndStrokeWidthFromDot-DkU5eemH.js";import"./Curve-Dry5U0vR.js";import"./step-CDYtnyIC.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DFRGKqZm.js";import"./Dot-Cod5GJXJ.js";import"./Symbols-MHhATWkf.js";import"./symbol-DssWsUDU.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BJExOnxQ.js";import"./Sector-DD9fEVLE.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
