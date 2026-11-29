import{R as t}from"./iframe-CekOcZP8.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BxAyR-QU.js";import{R as l}from"./zIndexSlice-D9D_2f1H.js";import{C as x}from"./ComposedChart-CaObx2jT.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-N5OTmD3j.js";import{L as a}from"./Line-eiI3qi71.js";import{X as c}from"./XAxis-C5CS1NuP.js";import{T as g}from"./Tooltip-CeWWqb-g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWrW-IRs.js";import"./get-CjriyByo.js";import"./Label-BmTAxpyZ.js";import"./Text-BOHXrhQr.js";import"./ZIndexLayer-CgM6rRUd.js";import"./index-BnJu_FZR.js";import"./index-DRL4FF5f.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CsWqGWux.js";import"./redux-toolkit.esm-DAzy1m0j.js";import"./axisSelectors-Dpes7NFA.js";import"./diverging-N350MAYW.js";import"./CartesianAxis-CFMn2lZW.js";import"./Layer-PDtSLnFK.js";import"./types-X6qrT8wD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CQQ6Sl1d.js";import"./index-C_J9lpAY.js";import"./index-DFBTtEvb.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CYo7cc0c.js";import"./index-BZ524oJn.js";import"./fillDefinitions-BCoQODNk.js";import"./CartesianChart-DC_hr9Ab.js";import"./chartDataContext--dr-CedO.js";import"./CategoricalChart-CdtHMHjF.js";import"./dataEntryStyles-DqW4y9oC.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B_WG0n20.js";import"./useAnimationId-D18zbABa.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DWo3C2PV.js";import"./tooltipContext-CBe4UxMR.js";import"./ErrorBarContext-F4EKKA2E.js";import"./activeStyles-ByLiOl-h.js";import"./SetGraphicalItem-BYVfRKVy.js";import"./getZIndexFromUnknown-NoFvnFUT.js";import"./useEffectiveDataKey-8c3N2H-e.js";import"./omit-CmRmMSlr.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-COGSt_lK.js";import"./Curve-fVB44drC.js";import"./step-CBsbh9FK.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DE_TnaIL.js";import"./Dot-CQPzaVIj.js";import"./Symbols-CZKmLKBW.js";import"./symbol-Hd65rckC.js";import"./getUniqPayload-lzeI0ngW.js";import"./uniqBy-WHSN9AFR.js";import"./iteratee-s_O913z_.js";import"./Cross-DIJEhyRQ.js";import"./Sector-BTKP3vtq.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
