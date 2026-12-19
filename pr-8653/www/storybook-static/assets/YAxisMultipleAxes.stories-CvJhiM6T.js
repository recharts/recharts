import{R as t}from"./iframe-Csh2hebI.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DRE7c8rc.js";import{R as l}from"./zIndexSlice-i3BjWj5T.js";import{C as x}from"./ComposedChart-CbfisODn.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bg0vvXr7.js";import{L as a}from"./Line-Wb_3eHhx.js";import{X as c}from"./XAxis-Dc47MH4c.js";import{T as g}from"./Tooltip-DGhYp3ot.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BYG2R4-X.js";import"./get-DkFe6FfX.js";import"./Label-BsRiHCho.js";import"./Text-CMl7MdJ2.js";import"./ZIndexLayer-Blp17-dS.js";import"./index-DBFhoFHU.js";import"./index-jtJa743l.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B40bPghv.js";import"./redux-toolkit.esm-B4jwP1ga.js";import"./axisSelectors-C39xnWX_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DoLb5vC5.js";import"./tags-1ets24TJ.js";import"./Layer-CXBW94ue.js";import"./types-DJ0JcTQ6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B87m21uZ.js";import"./index-D74CJEtD.js";import"./index-BY_L_qiX.js";import"./RechartsWrapper-BBKTThCI.js";import"./index-CSqi8GqJ.js";import"./fillDefinitions-DfrF0cfB.js";import"./CartesianChart-BdoL9iSo.js";import"./chartDataContext-D1_wqnL2.js";import"./CategoricalChart-C4_Oi4s6.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-5QZITI0V.js";import"./Rectangle-aTikb_XL.js";import"./useAnimationId-D8nxJkPr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D9bzYGSg.js";import"./tooltipContext-B-s-idYc.js";import"./ErrorBarContext-BQBIzBDM.js";import"./activeStyles-Bq4_vqIS.js";import"./SetGraphicalItem-S7riCo3r.js";import"./getZIndexFromUnknown-Btx5YI9x.js";import"./useEffectiveDataKey-veSpOnD7.js";import"./getMaxDotSize-Bocp9-RT.js";import"./Curve-AGEqhxKL.js";import"./step-DV-2mSQ4.js";import"./path-BBMZd4YL.js";import"./ActivePoints-9mibFM7-.js";import"./Dot-Cxc8Zo_S.js";import"./Symbols-C4E3cPOA.js";import"./symbol-BRyXCczP.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CbpZqZGb.js";import"./Sector-CYAXu-RV.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
