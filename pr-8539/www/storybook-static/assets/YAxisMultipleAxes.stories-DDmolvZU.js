import{R as t}from"./iframe-kr0LkBgU.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Db-PfoKY.js";import{R as l}from"./zIndexSlice-i2i9rpVo.js";import{C as x}from"./ComposedChart-BYlnYXuN.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DeKGE6Bb.js";import{L as a}from"./Line-sL-lYEXg.js";import{X as c}from"./XAxis-Tn3qz8Zb.js";import{T as g}from"./Tooltip-Bhyq_2As.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Buqalxji.js";import"./get-DkFe6FfX.js";import"./Label-BCvaCb_C.js";import"./Text-ghtRXVrh.js";import"./ZIndexLayer-MnlitPsG.js";import"./index-DqvUgKFb.js";import"./index-CPMl80wu.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DUvrwbdR.js";import"./redux-toolkit.esm-D1t5hLeq.js";import"./axisSelectors-3phwB3pN.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CDok15Nj.js";import"./tags-1ets24TJ.js";import"./Layer-CELZ4qB5.js";import"./types-BC5h4g4S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-By2_kCZt.js";import"./index-DkEbRUA_.js";import"./index-Cg7BdCv_.js";import"./RechartsWrapper-U9wU2JCE.js";import"./index-BR2kXp1w.js";import"./fillDefinitions-DA3rzRtw.js";import"./CartesianChart-Bm5qi5qr.js";import"./chartDataContext-CpfY5xRc.js";import"./CategoricalChart-9bIOSGhK.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D6MWseci.js";import"./Rectangle-DvzQD1tB.js";import"./useAnimationId-CfqiN5Uy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CJmg0nVs.js";import"./tooltipContext-B2gyj3KL.js";import"./ErrorBarContext-DfHuhb1q.js";import"./activeStyles-DhcrpzI1.js";import"./SetGraphicalItem-CJTbqdeI.js";import"./getZIndexFromUnknown-QZQJpmEP.js";import"./useEffectiveDataKey-DcCHiSsy.js";import"./getRadiusAndStrokeWidthFromDot-CqZ1V_fy.js";import"./Curve-B3MWm83w.js";import"./step-SwE7ly3E.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BP5TUMDX.js";import"./Dot-yny0zXsh.js";import"./Symbols-B7yaX---.js";import"./symbol-m1LW3Z4S.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BE-p2h8C.js";import"./Sector-CkRdZY97.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
