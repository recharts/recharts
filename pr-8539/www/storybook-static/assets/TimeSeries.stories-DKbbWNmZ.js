import{R as e}from"./iframe-kr0LkBgU.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Tn3qz8Zb.js";import{R as h}from"./zIndexSlice-i2i9rpVo.js";import{C as g}from"./ComposedChart-BYlnYXuN.js";import{L as x}from"./Line-sL-lYEXg.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-Bhyq_2As.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Buqalxji.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-CDok15Nj.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-D1t5hLeq.js";import"./index-DqvUgKFb.js";import"./index-CPMl80wu.js";import"./Layer-CELZ4qB5.js";import"./Text-ghtRXVrh.js";import"./ZIndexLayer-MnlitPsG.js";import"./Label-BCvaCb_C.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DUvrwbdR.js";import"./types-BC5h4g4S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-By2_kCZt.js";import"./index-DkEbRUA_.js";import"./index-Cg7BdCv_.js";import"./axisSelectors-3phwB3pN.js";import"./RechartsWrapper-U9wU2JCE.js";import"./index-BR2kXp1w.js";import"./fillDefinitions-DA3rzRtw.js";import"./CartesianChart-Bm5qi5qr.js";import"./chartDataContext-CpfY5xRc.js";import"./CategoricalChart-9bIOSGhK.js";import"./getRadiusAndStrokeWidthFromDot-CqZ1V_fy.js";import"./Curve-B3MWm83w.js";import"./step-SwE7ly3E.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CfqiN5Uy.js";import"./dataEntryStyles-D6MWseci.js";import"./ActivePoints-BP5TUMDX.js";import"./Dot-yny0zXsh.js";import"./activeStyles-DhcrpzI1.js";import"./Symbols-B7yaX---.js";import"./symbol-m1LW3Z4S.js";import"./ErrorBarContext-DfHuhb1q.js";import"./SetGraphicalItem-CJTbqdeI.js";import"./ActiveShapeUtils-CJmg0nVs.js";import"./useEffectiveDataKey-DcCHiSsy.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BE-p2h8C.js";import"./Rectangle-DvzQD1tB.js";import"./util-Dxo8gN5i.js";import"./Sector-CkRdZY97.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
