import{R as t}from"./iframe-CnHBErZP.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-D3JoOyU-.js";import{R as l}from"./zIndexSlice-D8bRGdqu.js";import{C as x}from"./ComposedChart-BFVGONpH.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DagM2JTf.js";import{L as a}from"./Line-CRLB4eJG.js";import{X as c}from"./XAxis-D5G7_rSG.js";import{T as g}from"./Tooltip-DqEVoetp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFuZL2FR.js";import"./get-cmkoey9f.js";import"./Label-DBO28X7V.js";import"./Text-BLVvkBGv.js";import"./ZIndexLayer-B1gQQKU0.js";import"./index-C0wEowCW.js";import"./index-Igi17d_M.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CFlGBGns.js";import"./redux-toolkit.esm-B0TdJgHx.js";import"./axisSelectors-CPEkDDl9.js";import"./diverging-BN4FGTtD.js";import"./CartesianAxis-CiI3ApCM.js";import"./Layer-gGVSn6_D.js";import"./types-DeXIhCLj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CeoIg3_0.js";import"./index-DKAiSXlQ.js";import"./index-ZhcGyP8v.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BsOIxC0T.js";import"./index-BE9_dK_V.js";import"./fillDefinitions-D8DiO8sh.js";import"./CartesianChart-Cw7BBLV6.js";import"./chartDataContext-cqu8cDje.js";import"./CategoricalChart-DEovEIRw.js";import"./dataEntryStyles-B80gy-7p.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DFFEcJSB.js";import"./useAnimationId-D7i8gVLi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BglqV0BD.js";import"./tooltipContext-B2jali06.js";import"./ErrorBarContext-D-3fIrTf.js";import"./activeStyles-CdT17Vc2.js";import"./SetGraphicalItem-BLFArc4k.js";import"./getZIndexFromUnknown-CepyB9Kk.js";import"./useEffectiveDataKey-Br8WJoO1.js";import"./useZoomAwareAnimation-C9mZoGjB.js";import"./omit-0NKHLjFV.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DUQWvfBa.js";import"./Curve-DlR6rGE8.js";import"./step-ByHZyFYS.js";import"./path-BBMZd4YL.js";import"./ActivePoints-COhIGSuA.js";import"./Dot-DqgRkjzF.js";import"./Symbols-aPwTak1X.js";import"./symbol-OLhKE67T.js";import"./getUniqPayload-DzKQVG1O.js";import"./uniqBy-C6QbutsO.js";import"./iteratee-CGcbAvHF.js";import"./Cross-EBHRKDb2.js";import"./Sector-kLZTWH9w.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
