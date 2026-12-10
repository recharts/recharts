import{R as t}from"./iframe-A-foZta4.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-D7GJ44fm.js";import{R as l}from"./zIndexSlice-C5qbPKzZ.js";import{C as x}from"./ComposedChart-C-lKyt-r.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Dh_VR3n4.js";import{L as a}from"./Line-BMOKk6FA.js";import{X as c}from"./XAxis-DlAptGka.js";import{T as g}from"./Tooltip-DZENwYTH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BGnmI2y3.js";import"./get-DkFe6FfX.js";import"./Label-wBjqI8hd.js";import"./Text-DEPkMtKQ.js";import"./ZIndexLayer-CxCwf7TH.js";import"./index-3E39IIjm.js";import"./index-Cpt_Cdkb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CYq6Onjv.js";import"./redux-toolkit.esm-o1XZ-uQ8.js";import"./axisSelectors-BaRNDyuJ.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DDa77Ydo.js";import"./tags-1ets24TJ.js";import"./Layer--ZX55jr7.js";import"./types-V-ms4sQE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CL0s9C_d.js";import"./index-D9Tuf-qP.js";import"./index-Bj7HWga0.js";import"./RechartsWrapper-yoyIfqnz.js";import"./index-BJaUbOTx.js";import"./fillDefinitions-BCXSagno.js";import"./CartesianChart-DDP13SYN.js";import"./chartDataContext-D8h7tiPx.js";import"./CategoricalChart-B0AI6LQ8.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DEvbnSqt.js";import"./Rectangle-B6BFMXpZ.js";import"./useAnimationId-Dd1KTuBe.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRBTVhoK.js";import"./tooltipContext-WBrYRusx.js";import"./ErrorBarContext-CwL0OWdD.js";import"./activeStyles-B501Fqla.js";import"./SetGraphicalItem-BYtf4k54.js";import"./getZIndexFromUnknown-Bqqee1gu.js";import"./useEffectiveDataKey-D_Pzn0Hy.js";import"./getRadiusAndStrokeWidthFromDot-699FVeGr.js";import"./Curve-BdgdtXfk.js";import"./step-B9XlgjqW.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DIV9-T5x.js";import"./Dot-DsA6kBOn.js";import"./Symbols-DVB3KGbt.js";import"./symbol-Bs5H7Cl7.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Ch58jAkn.js";import"./Sector-CNXfMNnj.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
